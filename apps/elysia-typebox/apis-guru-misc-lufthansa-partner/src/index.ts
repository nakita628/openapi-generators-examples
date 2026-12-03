import { Elysia } from 'elysia'
import { baggage } from './modules/baggage'
import { offers } from './modules/offers'
import { orders } from './modules/orders'
import { preflight } from './modules/preflight'
import { promotions } from './modules/promotions'
import { references } from './modules/references'

export const app = new Elysia()
  .use(baggage)
  .use(offers)
  .use(orders)
  .use(preflight)
  .use(promotions)
  .use(references)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
