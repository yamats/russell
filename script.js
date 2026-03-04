function computeTotal() {

    let prices = document.querySelectorAll(".price");
    let quantities = document.querySelectorAll(".qty");

    let total = 0;

    for (let i = 0; i < prices.length; i++) {

        let price = parseFloat(prices[i].value);
        let qty = parseInt(quantities[i].value) || 0;

        total += price * qty;
    }

    let age = parseInt(document.getElementById("age").value) || 0;

    let discount = 0;

    if (age >= 60) {
        discount = total * 0.12;
    }

    let finalTotal = total - discount;

    document.getElementById("originalTotal").textContent =
        "₱" + total.toFixed(2);

    document.getElementById("discount").textContent =
        "₱" + discount.toFixed(2);

    document.getElementById("finalTotal").textContent =
        "₱" + finalTotal.toFixed(2);
}
