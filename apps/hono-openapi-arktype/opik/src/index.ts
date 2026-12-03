import { Hono } from 'hono'
import { isAliveHandler, oauthHandler, opikHandler, v1Handler, wellKnownHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', isAliveHandler)
  .route('/', oauthHandler)
  .route('/', opikHandler)
  .route('/', v1Handler)
  .route('/', wellKnownHandler)

export default app
