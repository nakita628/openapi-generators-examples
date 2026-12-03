import { Hono } from 'hono'
import { notificatorHandler, offerManagerHandler, sellerRegisterHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', notificatorHandler)
  .route('/', offerManagerHandler)
  .route('/', sellerRegisterHandler)

export default app
