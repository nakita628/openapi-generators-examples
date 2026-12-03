import { Elysia } from 'elysia'
import { catalog } from './modules/catalog'
import { skuBinding } from './modules/skuBinding'

export const app = new Elysia().use(catalog).use(skuBinding)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
