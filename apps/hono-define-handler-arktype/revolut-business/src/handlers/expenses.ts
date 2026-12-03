import { Hono } from 'hono'
import {
  getExpensesHandler,
  getExpensesExpenseIdHandler,
  getExpensesExpenseIdReceiptsReceiptIdContentHandler,
} from '../routes'

export const expensesHandler = new Hono()
  .get(
    '/expenses',
    getExpensesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/expenses/:expense_id',
    getExpensesExpenseIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/expenses/:expense_id/receipts/:receipt_id/content',
    getExpensesExpenseIdReceiptsReceiptIdContentHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
