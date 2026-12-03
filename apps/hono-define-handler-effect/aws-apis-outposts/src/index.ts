import { Hono } from 'hono'
import {
  catalogHandler,
  connectionsHandler,
  listOrdersHandler,
  ordersHandler,
  outpostsHandler,
  sitesHandler,
  tagsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', catalogHandler)
  .route('/', connectionsHandler)
  .route('/', listOrdersHandler)
  .route('/', ordersHandler)
  .route('/', outpostsHandler)
  .route('/', sitesHandler)
  .route('/', tagsHandler)

export default app
