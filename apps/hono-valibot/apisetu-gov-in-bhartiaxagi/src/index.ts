import { Hono } from 'hono'
import { cripcHandler, cvipcHandler, hlipcHandler, tripcHandler, twipcHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', cripcHandler)
  .route('/', cvipcHandler)
  .route('/', hlipcHandler)
  .route('/', tripcHandler)
  .route('/', twipcHandler)

export default app
