import { Hono } from 'hono'
import { getActionPutIdentityPolicyHandler, postActionPutIdentityPolicyHandler } from '../routes'

export const actionPutIdentityPolicyHandler = new Hono()
  .get(
    '/#Action=PutIdentityPolicy',
    getActionPutIdentityPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutIdentityPolicy',
    postActionPutIdentityPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
