import { Elysia } from 'elysia'
import { articles } from './modules/articles'
import { categories } from './modules/categories'
import { comparisonShoppingPages } from './modules/comparisonShoppingPages'
import { conversations } from './modules/conversations'
import { countries } from './modules/countries'
import { csps } from './modules/csps'
import { curatedSets } from './modules/curatedSets'
import { currencies } from './modules/currencies'
import { feedback } from './modules/feedback'
import { handpicked } from './modules/handpicked'
import { listingConditions } from './modules/listingConditions'
import { listings } from './modules/listings'
import { my } from './modules/my'
import { orders } from './modules/orders'
import { paymentMethods } from './modules/paymentMethods'
import { priceguide } from './modules/priceguide'
import { products } from './modules/products'
import { sales } from './modules/sales'
import { shipping } from './modules/shipping'
import { shop } from './modules/shop'
import { shops } from './modules/shops'
import { wants } from './modules/wants'
import { webhooks } from './modules/webhooks'

export const app = new Elysia()
  .use(articles)
  .use(categories)
  .use(comparisonShoppingPages)
  .use(conversations)
  .use(countries)
  .use(csps)
  .use(curatedSets)
  .use(currencies)
  .use(feedback)
  .use(handpicked)
  .use(listingConditions)
  .use(listings)
  .use(my)
  .use(orders)
  .use(paymentMethods)
  .use(priceguide)
  .use(products)
  .use(sales)
  .use(shipping)
  .use(shop)
  .use(shops)
  .use(wants)
  .use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
