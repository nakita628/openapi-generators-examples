import { Hono } from 'hono'
import { getActionCreatePolicyHandler, postActionCreatePolicyHandler } from '../routes'

export const actionCreatePolicyHandler = new Hono()
  .get(
    '/#Action=CreatePolicy',
    getActionCreatePolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreatePolicy',
    postActionCreatePolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
