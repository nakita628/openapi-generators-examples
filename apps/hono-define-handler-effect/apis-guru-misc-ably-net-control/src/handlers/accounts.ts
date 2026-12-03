import { Hono } from 'hono'
import { getAccountsAccountIdAppsHandler, postAccountsAccountIdAppsHandler } from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:account_id/apps',
    getAccountsAccountIdAppsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:account_id/apps',
    postAccountsAccountIdAppsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
