import { Hono } from 'hono'
import {
  getTransactionAccountsIdHandler,
  putTransactionAccountsIdHandler,
  getTransactionAccountsIdTransactionsHandler,
  postTransactionAccountsIdTransactionsHandler,
} from '../routes'

export const transactionAccountsHandler = new Hono()
  .get(
    '/transaction_accounts/:id',
    getTransactionAccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/transaction_accounts/:id',
    putTransactionAccountsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transaction_accounts/:id/transactions',
    getTransactionAccountsIdTransactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transaction_accounts/:id/transactions',
    postTransactionAccountsIdTransactionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
