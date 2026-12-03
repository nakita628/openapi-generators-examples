import { Hono } from 'hono'
import { cashoutsHandler, grantsHandler, transactionsHandler, transfersHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', cashoutsHandler)
  .route('/', grantsHandler)
  .route('/', transactionsHandler)
  .route('/', transfersHandler)

export default app
