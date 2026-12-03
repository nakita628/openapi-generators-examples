import { Hono } from 'hono'
import { postAccountsGetHandler, postAccountsBalanceGetHandler } from '../routes'

export const accountsHandler = new Hono()
  .post(
    '/accounts/get',
    postAccountsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/balance/get',
    postAccountsBalanceGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
