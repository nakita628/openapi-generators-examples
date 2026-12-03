import { Elysia } from 'elysia'
import { rating } from './modules/rating'
import { review } from './modules/review'
import { reviews } from './modules/reviews'

export const app = new Elysia().use(rating).use(review).use(reviews)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
