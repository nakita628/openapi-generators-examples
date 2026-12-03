import { Hono } from 'hono'
import { getOrderTransactionListJsonHandler } from '../routes'

export const orderTransactionListJsonHandler = new Hono().get(
  '/order.transaction.list.json',
  getOrderTransactionListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
