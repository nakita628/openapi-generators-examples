import { Hono } from 'hono'
import { comboHandler, globalHandler, operationHandler, pathHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', comboHandler)
  .route('/', globalHandler)
  .route('/', operationHandler)
  .route('/', pathHandler)

export default app
