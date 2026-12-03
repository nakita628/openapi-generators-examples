import { Hono } from 'hono'
import {
  accountBalancesHandler,
  accountMovementsHandler,
  accountTransactionsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountBalancesHandler)
  .route('/', accountMovementsHandler)
  .route('/', accountTransactionsHandler)

export default app
