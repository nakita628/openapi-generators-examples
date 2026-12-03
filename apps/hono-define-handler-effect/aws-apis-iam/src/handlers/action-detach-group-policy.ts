import { Hono } from 'hono'
import { getActionDetachGroupPolicyHandler, postActionDetachGroupPolicyHandler } from '../routes'

export const actionDetachGroupPolicyHandler = new Hono()
  .get(
    '/#Action=DetachGroupPolicy',
    getActionDetachGroupPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DetachGroupPolicy',
    postActionDetachGroupPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
