import { Hono } from 'hono'
import { postAccountsBalanceGetHandler, postAccountsGetHandler } from '../routes'

export const accountsHandler = new Hono()
  .post(
    '/accounts/balance/get',
    postAccountsBalanceGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/get',
    postAccountsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
