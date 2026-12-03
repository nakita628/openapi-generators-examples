import { Elysia } from 'elysia'
import { orders } from './modules/orders'

export const app = new Elysia().use(orders)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
