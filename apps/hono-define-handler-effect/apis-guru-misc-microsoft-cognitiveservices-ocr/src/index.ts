import { Hono } from 'hono'
import { readHandler, recognizeTextHandler, textOperationsHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', readHandler)
  .route('/', recognizeTextHandler)
  .route('/', textOperationsHandler)

export default app
