import { Hono } from 'hono'
import { clientHandler, deviceAuthorizationHandler, tokenHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', clientHandler)
  .route('/', deviceAuthorizationHandler)
  .route('/', tokenHandler)

export default app
