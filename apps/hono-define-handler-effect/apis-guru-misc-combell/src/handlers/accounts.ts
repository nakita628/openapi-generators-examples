import { Hono } from 'hono'
import { getAccountsHandler, postAccountsHandler, getAccountsAccountIdHandler } from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    getAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts',
    postAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId',
    getAccountsAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
