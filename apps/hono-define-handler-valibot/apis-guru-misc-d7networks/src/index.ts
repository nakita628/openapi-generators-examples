import { Hono } from 'hono'
import { balanceHandler, sendHandler, sendbatchHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', balanceHandler)
  .route('/', sendHandler)
  .route('/', sendbatchHandler)

export default app
