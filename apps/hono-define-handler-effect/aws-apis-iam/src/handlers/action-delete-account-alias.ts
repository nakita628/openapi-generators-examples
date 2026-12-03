import { Hono } from 'hono'
import { getActionDeleteAccountAliasHandler, postActionDeleteAccountAliasHandler } from '../routes'

export const actionDeleteAccountAliasHandler = new Hono()
  .get(
    '/#Action=DeleteAccountAlias',
    getActionDeleteAccountAliasHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteAccountAlias',
    postActionDeleteAccountAliasHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
