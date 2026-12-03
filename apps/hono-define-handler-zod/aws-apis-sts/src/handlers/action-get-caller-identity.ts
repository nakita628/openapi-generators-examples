import { Hono } from 'hono'
import { getActionGetCallerIdentityHandler, postActionGetCallerIdentityHandler } from '../routes'

export const actionGetCallerIdentityHandler = new Hono()
  .get(
    '/#Action=GetCallerIdentity',
    getActionGetCallerIdentityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetCallerIdentity',
    postActionGetCallerIdentityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
