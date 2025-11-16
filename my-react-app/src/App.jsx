import "./App.css"; 
import { useState } from "react";

// dish images that appear on the left side
const dishes = [
  { id: 1, name: "Bao", img: "bao.jpg" },
  { id: 2, name: "Dumplings", img: "dumplings.jpeg" },
  { id: 3, name: "Kung Pao Chicken", img: "kongpao.jpg" },
  { id: 4, name: "Shaomai", img: "shaomai.jpg" },
  { id: 5, name: "Tofu", img: "tofu.jpg" },
];

// ingredient images that appear on the right panel
const ingredients = [
  { id: "chilli", name: "Chili", img: "chilli.jpg" },
  { id: "dpork", name: "Dumpling Pork", img: "dumpling prok.jpg" },
  { id: "dskin", name: "Dumpling Skin", img: "dumpling skin.jpg" },
  { id: "rawtofu", name: "Raw Tofu", img: "rawtofu.jpg" },
  { id: "shrimp", name: "Shrimp", img: "shrimp.jpg" },
  { id: "Oil", name: "Chili Oil", img: "oil.jpg" },
  { id: "Chicken", name: "Chicken Meat", img: "chicken.jpg" },
];

export default function App() {
  const [dragging, setDragging] = useState(null); 
  // keeps track of which ingredient is being dragged

  // each dish has its own list of dropped ingredients
  const [dishDrops, setDishDrops] = useState({
    1: [],
    2: [],
    3: [],
    4: [],
    5: [],
  });

  // when ingredient drag starts
  function handleDragStart(imgFile) {
    setDragging(imgFile); // save which ingredient image we picked up
  }

  // when ingredient is dropped into a dish box
  function handleDropOnDish(e, dishId) {
    e.preventDefault(); // allow dropping
    if (!dragging) return; // stop if nothing is being dragged

    // add the dragged ingredient into the correct dish's drop list
    setDishDrops((old) => ({
      ...old,
      [dishId]: [...old[dishId], dragging],
    }));

    setDragging(null); // reset dragging state
  }

  return (
    <div className="app">
      <div className="main-layout">

        {/* LEFT SIDE: dishes and drop boxes */}
        <div className="Menu">
          <div className="category-images">

            {dishes.map(({ id, name, img }) => (
              <div key={id} className="image-with-name">

                {/* dish image */}
                <img
                  src={`/images/${img}`}
                  alt={name}
                  className="dish-img"
                />

                {/* dish name */}
                <p className="image-name">{name}</p>

                {/* drop box under each dish */}
                <div
                  className="FavBoard"
                  onDragOver={(e) => e.preventDefault()} // allow dragging over
                  onDrop={(e) => handleDropOnDish(e, id)} // drop ingredient here
                >
                  {/* show all ingredients dropped into this dish */}
                  {dishDrops[id].map((file, index) => (
                    <img
                      key={index}
                      src={`/images/${file}`}
                      className="dropped-image"
                      alt=""
                    />
                  ))}
                </div>

              </div>
            ))}

          </div>
        </div>

        {/* Right side: draggable ingredients */}
        <div className="ingredient-panel">
          <h2>Ingredients</h2>

          <div className="ingredient-list">
            {ingredients.map((ing) => (
              <div key={ing.id} className="ingredient-tile">

                {/* ingredient image (draggable) */}
                <img
                  src={`/images/${ing.img}`}
                  alt={ing.name}
                  className="ingredient-img"
                  draggable
                  onDragStart={() => handleDragStart(ing.img)} // start dragging
                />

                <p className="ingredient-name">{ing.name}</p>

              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}
