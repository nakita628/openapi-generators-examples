import { Hono } from 'hono'
import { postAccountsUserTokenAccountTypeAccountNameHandler } from '../routes'

export const accountsHandler = new Hono().post(
  '/accounts/:userToken/:accountType/:accountName',
  postAccountsUserTokenAccountTypeAccountNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
)
