let products = [];
let editIndex = null;
let debounceTimer;

const gridView = document.getElementById("gridView");
const listView = document.getElementById("listView");
const listBody = document.getElementById("listBody");
const modal = document.getElementById("modalOverlay");
const deleteBtn = document.getElementById("deleteBtn");

// ---------------- MODAL ----------------
document.getElementById("openModalBtn").onclick = () => openModal();
document.getElementById("closeModalBtn").onclick = () => modal.style.display = "none";

modal.onclick = e => {
  if (e.target === modal) modal.style.display = "none";
};

function openModal(product = null, index = null) {
  modal.style.display = "flex";
  editIndex = index;
  clearErrors();
  document.getElementById("productForm").reset();

  if (product) {
    productName.value = product.name;
    category.value = product.category;
    price.value = product.price;
    stock.value = product.stock;
    description.value = product.description;
    deleteBtn.classList.remove("hidden");
  } else {
    deleteBtn.classList.add("hidden");
  }
}

// ---------------- ADD / EDIT ----------------
document.getElementById("productForm").addEventListener("submit", e => {
  e.preventDefault();
  clearErrors();

  if (!validateForm()) return;

  const product = {
    name: productName.value.trim(),
    category: category.value.trim(),
    price: price.value,
    stock: stock.value,
    description: description.value.trim()
  };

  if (editIndex !== null) {
    products[editIndex] = product;
  } else {
    products.push(product);
  }

  modal.style.display = "none";
  render(products);
});

// ---------------- DELETE ----------------
deleteBtn.onclick = () => {
  if (editIndex !== null) {
    products.splice(editIndex, 1);
    modal.style.display = "none";
    render(products);
  }
};

// ---------------- VALIDATION ----------------
function validateForm() {
  let valid = true;

  if (!productName.value.trim()) {
    nameError.innerText = "Product name is required";
    valid = false;
  }

  if (!category.value.trim()) {
    categoryError.innerText = "Category is required";
    valid = false;
  }

  if (!price.value) {
    priceError.innerText = "Price is required";
    valid = false;
  }

  return valid;
}

function clearErrors() {
  document.querySelectorAll(".error").forEach(e => e.innerText = "");
}

// ---------------- RENDER ----------------
function render(data) {
  gridView.innerHTML = "";
  listBody.innerHTML = "";

  data.forEach((p, i) => {
    // GRID
    const card = document.createElement("div");
    card.className = "card";
    const rupee = "\u20B9";
    card.innerHTML = `
      <h4>${p.name}</h4>
      <p>${p.category}</p>
      <p>${rupee}${p.price}</p>
      <p>Stock: ${p.stock}</p>
      <button onclick="openModal(products[${i}], ${i})">Edit</button>
    `;
    gridView.appendChild(card);

    // LIST
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${p.name}</td>
      <td>${p.category}</td>
      <td>${rupee}${p.price}</td>
      <td>${p.stock}</td>
      <td>
        <button onclick="openModal(products[${i}], ${i})">Edit</button>
      </td>
    `;
    listBody.appendChild(row);
  });
}

// ---------------- VIEW TOGGLE ----------------
gridBtn.onclick = () => {
  gridView.classList.remove("hidden");
  listView.classList.add("hidden");
};

listBtn.onclick = () => {
  listView.classList.remove("hidden");
  gridView.classList.add("hidden");
};

// ---------------- SEARCH (REAL-TIME + 500ms DEBOUNCE) ----------------
searchInput.addEventListener("input", e => {
  clearTimeout(debounceTimer);

  debounceTimer = setTimeout(() => {
    const value = e.target.value.toLowerCase();

    const filteredProducts = products.filter(p =>
      p.name.toLowerCase().includes(value)
    );

    render(filteredProducts);
  }, 500);
});
