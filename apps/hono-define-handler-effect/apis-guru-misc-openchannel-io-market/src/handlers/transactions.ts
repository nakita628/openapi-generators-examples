import { Hono } from 'hono'
import {
  getTransactionsHandler,
  getTransactionsTransactionIdHandler,
  postTransactionsTransactionIdHandler,
  deleteTransactionsTransactionIdHandler,
} from '../routes'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    getTransactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transactions/:transactionId',
    getTransactionsTransactionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/:transactionId',
    postTransactionsTransactionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/transactions/:transactionId',
    deleteTransactionsTransactionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
