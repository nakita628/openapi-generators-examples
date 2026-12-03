import { Elysia } from 'elysia'
import { orders } from './modules/orders'
import { outposts } from './modules/outposts'
import { sites } from './modules/sites'
import { catalog } from './modules/catalog'
import { connections } from './modules/connections'
import { listOrders } from './modules/listOrders'
import { tags } from './modules/tags'

export const app = new Elysia()
  .use(orders)
  .use(outposts)
  .use(sites)
  .use(catalog)
  .use(connections)
  .use(listOrders)
  .use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
