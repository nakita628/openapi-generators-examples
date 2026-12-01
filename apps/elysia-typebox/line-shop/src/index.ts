import { Elysia } from 'elysia'
import { shop } from './modules/shop'

export const app = new Elysia().use(shop)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
