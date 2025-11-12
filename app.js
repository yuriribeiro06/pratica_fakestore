const API_URL = "https://fakestoreapi.com/products";
const container = document.getElementById("produtos-container");
const statusMsg = document.getElementById("status-msg");

// Função principal para carregar produtos
async function carregarProdutos() {
  try {
    // Exibe mensagem de carregamento
    statusMsg.textContent = "Carregando produtos...";

    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Erro ao buscar produtos: ${response.status}`);
    }

    const produtos = await response.json();

    // Limpa a mensagem de status
    container.innerHTML = "";

    // Renderiza cada produto
    produtos.forEach((produto) => {
      const card = criarCardProduto(produto);
      container.appendChild(card);
    });
  } catch (erro) {
    console.error(erro);
    statusMsg.textContent = "Não foi possível carregar os produtos. Tente novamente mais tarde.";
  }
}

// Função para criar o elemento de card
function criarCardProduto(produto) {
  const card = document.createElement("div");
  card.classList.add("card");

  const img = document.createElement("img");
  img.src = produto.image;
  img.alt = produto.title;

  const body = document.createElement("div");
  body.classList.add("card-body");

  const titulo = document.createElement("h3");
  titulo.textContent = produto.title;

  const preco = document.createElement("p");
  preco.classList.add("price");
  preco.textContent = `R$ ${produto.price.toFixed(2)}`;

  const categoria = document.createElement("span");
  categoria.classList.add("category");
  categoria.textContent = produto.category;

  body.appendChild(titulo);
  body.appendChild(preco);
  body.appendChild(categoria);

  card.appendChild(img);
  card.appendChild(body);

  return card;
}

// Inicializa a página
carregarProdutos();