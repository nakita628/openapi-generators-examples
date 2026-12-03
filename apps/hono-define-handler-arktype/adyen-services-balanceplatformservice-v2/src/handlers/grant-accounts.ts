import { Hono } from 'hono'
import { getGrantAccountsIdHandler } from '../routes'

export const grantAccountsHandler = new Hono().get(
  '/grantAccounts/:id',
  getGrantAccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
