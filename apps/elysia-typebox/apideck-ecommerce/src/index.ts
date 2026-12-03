import { Elysia } from 'elysia'
import { ecommerce } from './modules/ecommerce'

export const app = new Elysia().use(ecommerce)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
