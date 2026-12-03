import { Hono } from 'hono'
import { getActionPutGroupPolicyHandler, postActionPutGroupPolicyHandler } from '../routes'

export const actionPutGroupPolicyHandler = new Hono()
  .get(
    '/#Action=PutGroupPolicy',
    getActionPutGroupPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutGroupPolicy',
    postActionPutGroupPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
