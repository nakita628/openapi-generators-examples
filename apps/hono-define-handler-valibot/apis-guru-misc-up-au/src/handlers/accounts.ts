import { Hono } from 'hono'
import {
  getAccountsHandler,
  getAccountsAccountIdTransactionsHandler,
  getAccountsIdHandler,
} from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    getAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/transactions',
    getAccountsAccountIdTransactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:id',
    getAccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
