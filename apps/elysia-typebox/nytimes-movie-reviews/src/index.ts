import { Elysia } from 'elysia'
import { reviews } from './modules/reviews'

export const app = new Elysia().use(reviews)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
