import { Hono } from 'hono'
import { getActionDetachUserPolicyHandler, postActionDetachUserPolicyHandler } from '../routes'

export const actionDetachUserPolicyHandler = new Hono()
  .get(
    '/#Action=DetachUserPolicy',
    getActionDetachUserPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DetachUserPolicy',
    postActionDetachUserPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
