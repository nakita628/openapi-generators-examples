import { Hono } from 'hono'
import { descriptionHandler, queryHandler, queryExtensionHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', descriptionHandler)
  .route('/', queryHandler)
  .route('/', queryExtensionHandler)

export default app
