import { initTRPC } from '@trpc/server'
import { ratingRouter } from './rating'
import { reviewRouter } from './review'
import { reviewsRouter } from './reviews'

const t = initTRPC.create()

export const appRouter = t.router({
  rating: ratingRouter,
  review: reviewRouter,
  reviews: reviewsRouter,
})
