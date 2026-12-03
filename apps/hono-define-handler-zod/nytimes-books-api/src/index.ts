import { Hono } from 'hono'
import { listsHandler, listsFormatHandler, reviewsFormatHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', listsHandler)
  .route('/', listsFormatHandler)
  .route('/', reviewsFormatHandler)

export default app
