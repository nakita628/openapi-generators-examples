import { Hono } from 'hono'
import {
  getDeclinedTransactionsHandler,
  getDeclinedTransactionsDeclinedTransactionIdHandler,
} from '../routes'

export const declinedTransactionsHandler = new Hono()
  .get(
    '/declined_transactions',
    getDeclinedTransactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/declined_transactions/:declined_transaction_id',
    getDeclinedTransactionsDeclinedTransactionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
