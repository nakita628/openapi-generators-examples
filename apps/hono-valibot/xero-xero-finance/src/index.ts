import { Hono } from 'hono'
import {
  bankStatementsPlusHandler,
  cashValidationHandler,
  financialStatementsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', bankStatementsPlusHandler)
  .route('/', cashValidationHandler)
  .route('/', financialStatementsHandler)

export default app
