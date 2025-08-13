document.addEventListener('DOMContentLoaded', () => {

    // --- SELETORES DE ELEMENTOS ---
    const productCards = document.querySelectorAll('.card');
    // Modal de Produto
    const modalOverlay = document.getElementById('modal-overlay');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalPrice = document.getElementById('modal-price');
    const modalQuantityInput = document.getElementById('modal-quantity');
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    const closeProductModalBtn = document.querySelector('#product-modal .close-btn');
    const modalPlusBtn = document.getElementById('plus-btn'); // NOVO: Seletor para o botão + do modal
    const modalMinusBtn = document.getElementById('minus-btn'); // NOVO: Seletor para o botão - do modal
    // Carrinho Lateral
    const cartMenuLink = document.querySelector('.cart-menu a');
    const cartSidebarOverlay = document.getElementById('cart-sidebar-overlay');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalPriceEl = document.getElementById('cart-total-price');
    const cartCountSpan = document.getElementById('cart-count');
    const closeCartBtn = document.getElementById('close-cart-btn');
    
    // --- ESTADO DA APLICAÇÃO ---
    let cart = [];
    let currentCardElement = null;

    // --- FUNÇÕES ---

    function openProductModal(card) {
        currentCardElement = card;
        const name = card.dataset.name;
        const price = parseFloat(card.dataset.price).toFixed(2);
        const image = card.dataset.image;
        
        modalTitle.innerText = name;
        modalPrice.innerText = `R$ ${price.replace('.', ',')}`;
        modalImg.src = image;
        modalQuantityInput.value = 1;
        modalOverlay.classList.remove('hidden');
    }

    function closeProductModal() {
        modalOverlay.classList.add('hidden');
    }

    function openCartSidebar() {
        renderCart();
        cartSidebarOverlay.classList.remove('hidden');
    }

    function closeCartSidebar() {
        cartSidebarOverlay.classList.add('hidden');
    }
    
    function handleAddToCart() {
        const id = currentCardElement.dataset.id;
        const name = currentCardElement.dataset.name;
        const price = parseFloat(currentCardElement.dataset.price);
        const image = currentCardElement.dataset.image;
        const quantity = parseInt(modalQuantityInput.value);

        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({ id, name, price, image, quantity });
        }
        
        closeProductModal();
        updateCartCount();
        openCartSidebar();
    }

    function renderCart() {
        cartItemsContainer.innerHTML = '';
        let totalPrice = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="cart-empty-msg">Seu carrinho está vazio.</p>';
        } else {
            cart.forEach(item => {
                totalPrice += item.price * item.quantity;
                const itemHtml = `
                    <div class="cart-item" data-id="${item.id}">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="cart-item-info">
                            <h4>${item.name}</h4>
                            <p class="price">R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}</p>
                            <div class="cart-item-actions">
                                <div class="quantity-selector">
                                    <button class="quantity-btn cart-quantity-minus">-</button>
                                    <input type="number" class="quantity-input" value="${item.quantity}" min="1" readonly>
                                    <button class="quantity-btn cart-quantity-plus">+</button>
                                </div>
                                <button class="remove-item-btn">
                                    <img src="https://icongr.am/clarity/trash.svg?size=24&color=fd767e" alt="Remover">
                                </button>
                            </div>
                        </div>
                    </div>
                `;
                cartItemsContainer.innerHTML += itemHtml;
            });
        }

        cartTotalPriceEl.innerText = `R$ ${totalPrice.toFixed(2).replace('.', ',')}`;
    }
    
    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountSpan.innerText = totalItems;
    }

    function handleCartActions(event) {
        const target = event.target;
        const cartItemDiv = target.closest('.cart-item');
        if (!cartItemDiv) return;
        
        const id = cartItemDiv.dataset.id;
        const itemInCart = cart.find(item => item.id === id);

        if (target.classList.contains('cart-quantity-plus')) {
            itemInCart.quantity++;
        }
        
        if (target.classList.contains('cart-quantity-minus')) {
            if (itemInCart.quantity > 1) {
                itemInCart.quantity--;
            } else {
                cart = cart.filter(item => item.id !== id);
            }
        }
        
        if (target.closest('.remove-item-btn')) {
            cart = cart.filter(item => item.id !== id);
        }

        renderCart();
        updateCartCount();
    }

    // --- EVENT LISTENERS (Ouvintes de eventos) ---

    productCards.forEach(card => {
        card.addEventListener('click', () => openProductModal(card));
    });

    addToCartBtn.addEventListener('click', handleAddToCart);

    cartMenuLink.addEventListener('click', (e) => {
        e.preventDefault();
        openCartSidebar();
    });

    closeProductModalBtn.addEventListener('click', closeProductModal);
    closeCartBtn.addEventListener('click', closeCartSidebar);
    modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeProductModal(); });
    cartSidebarOverlay.addEventListener('click', (e) => { if (e.target === cartSidebarOverlay) closeCartSidebar(); });

    cartItemsContainer.addEventListener('click', handleCartActions);

    // NOVO: Adicionando os eventos para os botões de quantidade do MODAL DE PRODUTO
    modalPlusBtn.addEventListener('click', () => {
        modalQuantityInput.value = parseInt(modalQuantityInput.value) + 1;
    });

    modalMinusBtn.addEventListener('click', () => {
        const currentValue = parseInt(modalQuantityInput.value);
        if (currentValue > 1) {
            modalQuantityInput.value = currentValue - 1;
        }
    });

});
