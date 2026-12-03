import { Hono } from 'hono'
import { ratingHandler, reviewHandler, reviewsHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', ratingHandler)
  .route('/', reviewHandler)
  .route('/', reviewsHandler)

export default app
