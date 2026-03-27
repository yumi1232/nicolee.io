const products = [
  {
    name: "Affogato",
    price: 160,
    imageFile: "affogato",
    description: "Espresso poured over creamy vanilla ice cream."
  },
  {
    name: "Americano",
    price: 120,
    imageFile: "americano",
    description: "Bold espresso shots with smooth hot water."
  },
  {
    name: "Caramel Macchiato",
    price: 170,
    imageFile: "Caramel Macchiato",
    description: "Espresso with milk and caramel drizzle."
  },
  {
    name: "Caramel White Chocolate",
    price: 180,
    imageFile: "caramel white chocolate",
    description: "Creamy white chocolate with caramel flavor."
  },
  {
    name: "Cortado",
    price: 140,
    imageFile: "cortado",
    description: "Equal parts espresso and steamed milk."
  },
  {
    name: "Expresso",
    price: 130,
    imageFile: "expresso",
    description: "Strong and aromatic single-shot coffee classic."
  },
  {
    name: "Hazelnut Salted Caramel Flat White - Tasty Coffee Tales",
    price: 190,
    imageFile: "Hazelnut Salted Caramel Flat White - Tasty Coffee Tales",
    description: "Flat white with hazelnut, salted caramel notes."
  },
  {
    name: "Latte",
    price: 150,
    imageFile: "latte",
    description: "Smooth espresso with creamy steamed milk."
  },
  {
    name: "Strawberry Coffee Latte",
    price: 185,
    imageFile: "Strawberry Coffee Latte",
    description: "Sweet strawberry twist on a creamy latte."
  },
  {
    name: "White Mocha Latte",
    price: 180,
    imageFile: "White Mocha Latte",
    description: "Espresso and white chocolate with steamed milk."
  }
];

let total = 0;
const imageExtensions = ["jpg", "jpeg", "png", "webp"];

function getImagePath(imageFile, extension){
  return `./images/${encodeURIComponent(imageFile)}.${extension}`;
}

function handleImageError(img){
  const nextIndex = Number(img.dataset.extIndex || "0") + 1;
  const imageFile = img.dataset.imageFile;

  if (nextIndex < imageExtensions.length) {
    img.dataset.extIndex = String(nextIndex);
    img.src = getImagePath(imageFile, imageExtensions[nextIndex]);
    return;
  }

  img.src = "https://via.placeholder.com/600x400?text=Coffee+Image";
}

function renderProducts(){
  const container = document.getElementById("products");
  if (!container) return;
  container.innerHTML = "";

  products.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <img
          src="${getImagePath(p.imageFile, imageExtensions[0])}"
          alt="${p.name}"
          data-image-file="${p.imageFile}"
          data-ext-index="0"
          onerror="handleImageError(this)"
        >
        <h3>${p.name}</h3>
        <p class="desc">${p.description}</p>
        <p class="price">₱${p.price}</p>
        <button onclick="buy(${p.price})">Buy</button>
      </div>
    `;
  });
}

function buy(price){
  total += price;
  const totalEl = document.getElementById("total");
  if (totalEl) {
    totalEl.innerText = "₱" + total;
  }
}

function checkout(){
  if (total === 0) {
    alert("Please add at least one drink before checkout.");
    return;
  }

  const fullName = document.getElementById("fullName").value.trim();
  const deliveryAddress = document.getElementById("deliveryAddress").value.trim();
  const phoneNumber = document.getElementById("phoneNumber").value.trim();

  if (!fullName || !deliveryAddress || !phoneNumber) {
    alert("Please complete all required checkout fields.");
    return;
  }

  const selectedPayment = document.querySelector('input[name="payment"]:checked');
  const paymentMethod = selectedPayment ? selectedPayment.value : "Cash on Delivery (COD)";

  alert(
    `Order placed! ☕\nName: ${fullName}\nAddress: ${deliveryAddress}\nPhone: ${phoneNumber}\nPayment: ${paymentMethod}\nTotal: ₱${total}`
  );
}

function orderNow(){
  const menuSection = document.getElementById("menu");
  if (menuSection) {
    menuSection.scrollIntoView({
      behavior: "smooth"
    });
  }
}

renderProducts();