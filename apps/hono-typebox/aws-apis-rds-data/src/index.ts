import { Hono } from 'hono'
import {
  batchExecuteHandler,
  beginTransactionHandler,
  commitTransactionHandler,
  executeHandler,
  executeSqlHandler,
  rollbackTransactionHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', batchExecuteHandler)
  .route('/', beginTransactionHandler)
  .route('/', commitTransactionHandler)
  .route('/', executeHandler)
  .route('/', executeSqlHandler)
  .route('/', rollbackTransactionHandler)

export default app
