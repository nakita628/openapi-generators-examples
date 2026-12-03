import { Hono } from 'hono'
import { getActionGetPolicyVersionHandler, postActionGetPolicyVersionHandler } from '../routes'

export const actionGetPolicyVersionHandler = new Hono()
  .get(
    '/#Action=GetPolicyVersion',
    getActionGetPolicyVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetPolicyVersion',
    postActionGetPolicyVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
