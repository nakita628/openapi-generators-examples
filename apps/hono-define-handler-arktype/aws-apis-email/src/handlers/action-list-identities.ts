import { Hono } from 'hono'
import { getActionListIdentitiesHandler, postActionListIdentitiesHandler } from '../routes'

export const actionListIdentitiesHandler = new Hono()
  .get(
    '/#Action=ListIdentities',
    getActionListIdentitiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListIdentities',
    postActionListIdentitiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
