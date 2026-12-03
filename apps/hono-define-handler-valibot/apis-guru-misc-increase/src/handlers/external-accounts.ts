import { Hono } from 'hono'
import {
  getExternalAccountsHandler,
  postExternalAccountsHandler,
  getExternalAccountsExternalAccountIdHandler,
  patchExternalAccountsExternalAccountIdHandler,
} from '../routes'

export const externalAccountsHandler = new Hono()
  .get(
    '/external_accounts',
    getExternalAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/external_accounts',
    postExternalAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/external_accounts/:external_account_id',
    getExternalAccountsExternalAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/external_accounts/:external_account_id',
    patchExternalAccountsExternalAccountIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
