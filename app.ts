interface CartItem {
    id: number;
    name: string;
    price: number;
    quantity: number;
}

class ShoppingCart {
    private cart: CartItem[] = [];



    public addToCart(
    id: number,
    name: string,
    price: number,
    quantity: number
    ): void {
        const item: CartItem = {
            id, 
            name,
            price,
            quantity
        };

        this.cart.push(item);

        console.log(`${name} added successfully`);
    }

    public removeFromCart(id: number): void {
        this.cart = this.cart.filter(item => item.id !== id);

        console.log("Item removed.");
    }

    public getTotalPrice(): number {
        let total = 0;
        for (const item of this.cart) {
            total += item.price * item.quantity;
        }

        return total;
    }

    public searchByName(name: string): CartItem | null {
        for (const item of this.cart) {
            if (item.name.toLowerCase() === name.toLowerCase()) {
                return item;
            }
        }
        

        return null;
        
    }

    public fastSearchByName(name: string): CartItem | null {

        this.cart.sort((a, b) =>  
            a.name.localeCompare(b.name)
    );

    let left = 0;
    let right = this.cart.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) /2);

        const compare = 
            this.cart[mid].name.localeCompare(name);

        if (compare === 0) {

            return this.cart[mid];

        } else if (compare < 0) {
            left = mid + 1;

        } else {
            right = mid - 1;
        }

    }

    return null;
    }


    public sortByPriceAscending(): void {
       
        this.cart.sort((a, b) => a.price - b.price);
    
    
    }

    public sortByPriceDescending(): void {

        this.cart.sort((a, b) => b.price - a.price);

    }

    public printCart(): void {
        console.log("\n===== SHOPPING CART =====");

        this.cart.forEach(item => {
            console.log(`ID: ${item.id}, Name: ${item.name}, price: ${item.price}, Quantity: ${item.quantity}`);

        });

    }
    
}

const cart = new ShoppingCart();

cart.addToCart(1, "Rice", 8900, 2);
cart.addToCart(2, "Cornflakes", 8000, 21);
cart.addToCart(3, "Wheat", 5440, 8);
cart.addToCart(4, "Eggs", 5000, 3);
cart.addToCart(5, "Milo", 5000, 10);
cart.addToCart(6, "Flour", 4900, 12);
cart.addToCart(7, "Pack", 5090, 2);
cart.addToCart(8, "Strawberry", 5600, 5);
cart.addToCart(9, "Yam", 3000, 1);
cart.addToCart(10, "Maize", 5060, 92);
cart.addToCart(11, "Beans", 5025, 42);

cart.printCart();

console.log(cart.getTotalPrice());

console.log(cart.searchByName("Milk"));

cart.sortByPriceAscending();

cart.removeFromCart(3);

cart.printCart();
    



    




