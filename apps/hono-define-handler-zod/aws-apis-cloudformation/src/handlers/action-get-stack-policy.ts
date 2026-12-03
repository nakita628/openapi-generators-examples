import { Hono } from 'hono'
import { getActionGetStackPolicyHandler, postActionGetStackPolicyHandler } from '../routes'

export const actionGetStackPolicyHandler = new Hono()
  .get(
    '/#Action=GetStackPolicy',
    getActionGetStackPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetStackPolicy',
    postActionGetStackPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
