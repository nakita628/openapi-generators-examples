import { Hono } from 'hono'
import { getActionListAccountAliasesHandler, postActionListAccountAliasesHandler } from '../routes'

export const actionListAccountAliasesHandler = new Hono()
  .get(
    '/#Action=ListAccountAliases',
    getActionListAccountAliasesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListAccountAliases',
    postActionListAccountAliasesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
