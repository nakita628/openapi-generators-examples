import { Hono } from 'hono'
import { cripcHandler, cvipcHandler, hmipcHandler, tripcHandler, twipcHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', cripcHandler)
  .route('/', cvipcHandler)
  .route('/', hmipcHandler)
  .route('/', tripcHandler)
  .route('/', twipcHandler)

export default app
