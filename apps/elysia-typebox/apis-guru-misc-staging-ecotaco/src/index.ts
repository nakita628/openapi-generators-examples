import { Elysia } from 'elysia'
import { root } from './modules/root'
import { accounts } from './modules/accounts'
import { addresses } from './modules/addresses'
import { catchementAreas } from './modules/catchementAreas'
import { creditCards } from './modules/creditCards'
import { products } from './modules/products'
import { promotionalCodes } from './modules/promotionalCodes'
import { rides } from './modules/rides'

export const app = new Elysia()
  .use(root)
  .use(accounts)
  .use(addresses)
  .use(catchementAreas)
  .use(creditCards)
  .use(products)
  .use(promotionalCodes)
  .use(rides)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
