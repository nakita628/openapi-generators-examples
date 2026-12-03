import { Hono } from 'hono'
import { getActionGetPolicyHandler, postActionGetPolicyHandler } from '../routes'

export const actionGetPolicyHandler = new Hono()
  .get(
    '/#Action=GetPolicy',
    getActionGetPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetPolicy',
    postActionGetPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
