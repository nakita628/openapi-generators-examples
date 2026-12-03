import { Hono } from 'hono'
import { getActionUntagPolicyHandler, postActionUntagPolicyHandler } from '../routes'

export const actionUntagPolicyHandler = new Hono()
  .get(
    '/#Action=UntagPolicy',
    getActionUntagPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UntagPolicy',
    postActionUntagPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
