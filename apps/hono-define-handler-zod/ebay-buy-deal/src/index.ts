import { Hono } from 'hono'
import { dealItemHandler, eventHandler, eventItemHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', dealItemHandler)
  .route('/', eventHandler)
  .route('/', eventItemHandler)

export default app
