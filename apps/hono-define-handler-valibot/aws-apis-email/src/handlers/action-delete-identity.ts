import { Hono } from 'hono'
import { getActionDeleteIdentityHandler, postActionDeleteIdentityHandler } from '../routes'

export const actionDeleteIdentityHandler = new Hono()
  .get(
    '/#Action=DeleteIdentity',
    getActionDeleteIdentityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteIdentity',
    postActionDeleteIdentityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
