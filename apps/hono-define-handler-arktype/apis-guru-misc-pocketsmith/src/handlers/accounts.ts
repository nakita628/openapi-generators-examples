import { Hono } from 'hono'
import {
  getAccountsIdHandler,
  putAccountsIdHandler,
  deleteAccountsIdHandler,
  getAccountsIdTransactionsHandler,
} from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:id',
    getAccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:id',
    putAccountsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:id',
    deleteAccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:id/transactions',
    getAccountsIdTransactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
