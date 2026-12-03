import { Hono } from 'hono'
import { getTransactionsHandler, getTransactionsTransactionIdHandler } from '../routes'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    getTransactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transactions/:transaction_id',
    getTransactionsTransactionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
