import { Hono } from 'hono'
import { channelsHandler, keysHandler, pushHandler, statsHandler, timeHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', channelsHandler)
  .route('/', keysHandler)
  .route('/', pushHandler)
  .route('/', statsHandler)
  .route('/', timeHandler)

export default app
