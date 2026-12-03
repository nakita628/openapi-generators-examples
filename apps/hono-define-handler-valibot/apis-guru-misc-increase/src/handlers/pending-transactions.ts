import { Hono } from 'hono'
import {
  getPendingTransactionsHandler,
  getPendingTransactionsPendingTransactionIdHandler,
} from '../routes'

export const pendingTransactionsHandler = new Hono()
  .get(
    '/pending_transactions',
    getPendingTransactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pending_transactions/:pending_transaction_id',
    getPendingTransactionsPendingTransactionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
