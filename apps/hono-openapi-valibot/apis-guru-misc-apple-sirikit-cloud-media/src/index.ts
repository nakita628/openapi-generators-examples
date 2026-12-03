import { Hono } from 'hono'
import { configurationHandler, intentHandler, queuesHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', configurationHandler)
  .route('/', intentHandler)
  .route('/', queuesHandler)

export default app
