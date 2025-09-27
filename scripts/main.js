// ...existing code...
document.addEventListener('DOMContentLoaded', function () {
    const offerCards = document.querySelectorAll('.offer-card');
    const modal = document.getElementById('offerModal');
    const modalImg = document.getElementById('offerModalImg');
    const modalTitle = document.getElementById('offerModalTitle');
    const modalPrice = document.getElementById('offerModalPrice');
    const modalText = document.getElementById('offerModalText');
    const closeBtn = document.getElementById('closeOfferModal');

    offerCards.forEach(card => {
        card.addEventListener('click', function () {
            const img = card.querySelector('img');
            const title = card.querySelector('h3');
            const price = card.querySelector('.price');
            const offer = card.querySelector('.offer');
            modalImg.src = img.src;
            modalImg.alt = img.alt;
            modalTitle.textContent = title ? title.textContent : '';
            modalPrice.innerHTML = price ? price.innerHTML : '';
            modalText.textContent = offer ? offer.textContent : '';
            modal.style.display = 'flex';
        });
    });

    closeBtn.onclick = function () {
        modal.style.display = 'none';
    };

    window.onclick = function (event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
});
// ...existing code...