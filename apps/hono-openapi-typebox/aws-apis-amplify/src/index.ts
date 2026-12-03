import { Hono } from 'hono'
import { appsHandler, artifactsHandler, tagsHandler, webhooksHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', appsHandler)
  .route('/', artifactsHandler)
  .route('/', tagsHandler)
  .route('/', webhooksHandler)

export default app
