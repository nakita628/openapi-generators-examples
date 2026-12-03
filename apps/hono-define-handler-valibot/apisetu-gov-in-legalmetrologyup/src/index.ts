import { Hono } from 'hono'
import { delcsHandler, malcsHandler, palcsHandler, relcsHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', delcsHandler)
  .route('/', malcsHandler)
  .route('/', palcsHandler)
  .route('/', relcsHandler)

export default app
