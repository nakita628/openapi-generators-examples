import { Hono } from 'hono'
import { apiHandler, downloadHandler, feedsHandler, staticHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', apiHandler)
  .route('/', downloadHandler)
  .route('/', feedsHandler)
  .route('/', staticHandler)

export default app
