import { Hono } from 'hono'
import { facilitiesHandler, idsHandler, nearbyHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', facilitiesHandler)
  .route('/', idsHandler)
  .route('/', nearbyHandler)

export default app
