import { Elysia } from 'elysia'
import { product } from './modules/product'
import { productSummary } from './modules/productSummary'

export const app = new Elysia().use(product).use(productSummary)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
