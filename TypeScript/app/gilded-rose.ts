export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  // New updateQuality method using Strategy pattern
  updateQuality(): Array<Item> {
    for (const item of this.items) {
      const strategy = StrategyFactory.getStrategy(item);
      strategy.updateItem(item);
    }
    return this.items;
  }

  /* updateQuality() {
    for (let i = 0; i < this.items.length; i++) {
      if (this.items[i].name != 'Aged Brie' && this.items[i].name != 'Backstage passes to a TAFKAL80ETC concert') {
        if (this.items[i].quality > 0) {
          if (this.items[i].name != 'Sulfuras, Hand of Ragnaros') {
            this.items[i].quality = this.items[i].quality - 1
          }
        }
      } else {
        if (this.items[i].quality < 50) {
          this.items[i].quality = this.items[i].quality + 1
          if (this.items[i].name == 'Backstage passes to a TAFKAL80ETC concert') {
            if (this.items[i].sellIn < 11) {
              if (this.items[i].quality < 50) {
                this.items[i].quality = this.items[i].quality + 1
              }
            }
            if (this.items[i].sellIn < 6) {
              if (this.items[i].quality < 50) {
                this.items[i].quality = this.items[i].quality + 1
              }
            }
          }
        }
      }
      if (this.items[i].name != 'Sulfuras, Hand of Ragnaros') {
        this.items[i].sellIn = this.items[i].sellIn - 1;
      }
      if (this.items[i].sellIn < 0) {
        if (this.items[i].name != 'Aged Brie') {
          if (this.items[i].name != 'Backstage passes to a TAFKAL80ETC concert') {
            if (this.items[i].quality > 0) {
              if (this.items[i].name != 'Sulfuras, Hand of Ragnaros') {
                this.items[i].quality = this.items[i].quality - 1
              }
            }
          } else {
            this.items[i].quality = this.items[i].quality - this.items[i].quality
          }
        } else {
          if (this.items[i].quality < 50) {
            this.items[i].quality = this.items[i].quality + 1
          }
        }
      }
    }

    return this.items;
  } */
}

//Using Strategy pattern to handle different item types and their update rules
interface RuleStrategy {
  updateItem(item: Item): void;
}

abstract class BaseStrategy implements RuleStrategy {
  abstract updateItem(item: Item): void;

  protected changeQuality(item: Item, amount: number): void {
    item.quality = Math.max(0, Math.min(50, item.quality + amount));
  }

  protected decreaseSellIn(item: Item): void {
    item.sellIn -= 1;
  }
}

class NormalItemStrategy extends BaseStrategy {
  updateItem(item: Item): void {
    this.decreaseSellIn(item);
    const qualityChange = item.sellIn < 0 ? -2 : -1;
    this.changeQuality(item, qualityChange);
  }
}

class AgedBrieStrategy extends BaseStrategy {
  updateItem(item: Item): void {
    this.decreaseSellIn(item);
    const qualityChange = item.sellIn < 0 ? 2 : 1;
    this.changeQuality(item, qualityChange);
  }
}

class SulfurasStrategy extends BaseStrategy {
  updateItem(item: Item): void {
    // Sulfuras does not change in quality or sellIn
  }
}

class BackstagePassesStrategy extends BaseStrategy {
  updateItem(item: Item): void {
    this.decreaseSellIn(item);
    if (item.sellIn < 0) {
      item.quality = 0;
      return;
    }

    let qualityChange = 1;
    if (item.sellIn < 5) {
      qualityChange = 3;
    } else if (item.sellIn < 10) {
      qualityChange = 2;
    }

    this.changeQuality(item, qualityChange);
  }
}

class ConjuredStrategy extends BaseStrategy {
  updateItem(item: Item): void {
    this.decreaseSellIn(item);
    const qualityChange = item.sellIn < 0 ? -4 : -2;
    this.changeQuality(item, qualityChange);
  }
}

// Factory to get the appropriate strategy based on item name
class StrategyFactory {
  static getStrategy(item: Item): RuleStrategy {

    if(item.name === 'Aged Brie') {
      return new AgedBrieStrategy();
    }
    if(item.name === 'Sulfuras, Hand of Ragnaros') {
      return new SulfurasStrategy();
    }
    if(item.name === 'Backstage passes to a TAFKAL80ETC concert') {
      return new BackstagePassesStrategy();
    }
    if(item.name.toLowerCase().includes('conjured')) {
      return new ConjuredStrategy();
    }
    return new NormalItemStrategy();
  }
}