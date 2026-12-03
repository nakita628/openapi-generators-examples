import { Hono } from 'hono'
import { getActionPutUserPolicyHandler, postActionPutUserPolicyHandler } from '../routes'

export const actionPutUserPolicyHandler = new Hono()
  .get(
    '/#Action=PutUserPolicy',
    getActionPutUserPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutUserPolicy',
    postActionPutUserPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
