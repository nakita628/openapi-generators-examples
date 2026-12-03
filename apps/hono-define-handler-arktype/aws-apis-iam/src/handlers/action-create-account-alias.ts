import { Hono } from 'hono'
import { getActionCreateAccountAliasHandler, postActionCreateAccountAliasHandler } from '../routes'

export const actionCreateAccountAliasHandler = new Hono()
  .get(
    '/#Action=CreateAccountAlias',
    getActionCreateAccountAliasHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateAccountAlias',
    postActionCreateAccountAliasHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
