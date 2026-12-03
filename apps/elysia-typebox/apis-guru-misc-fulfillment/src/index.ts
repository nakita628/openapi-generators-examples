import { Elysia } from 'elysia'
import { accounting } from './modules/accounting'
import { inventory } from './modules/inventory'
import { oauth } from './modules/oauth'
import { orders } from './modules/orders'
import { returns } from './modules/returns'
import { track } from './modules/track'
import { users } from './modules/users'

export const app = new Elysia()
  .use(accounting)
  .use(inventory)
  .use(oauth)
  .use(orders)
  .use(returns)
  .use(track)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
