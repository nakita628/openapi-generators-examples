import { Hono } from 'hono'
import { dataHandler, entityHandler, searchHandler, suggestHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', dataHandler)
  .route('/', entityHandler)
  .route('/', searchHandler)
  .route('/', suggestHandler)

export default app
