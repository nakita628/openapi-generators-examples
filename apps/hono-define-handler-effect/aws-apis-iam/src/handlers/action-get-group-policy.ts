import { Hono } from 'hono'
import { getActionGetGroupPolicyHandler, postActionGetGroupPolicyHandler } from '../routes'

export const actionGetGroupPolicyHandler = new Hono()
  .get(
    '/#Action=GetGroupPolicy',
    getActionGetGroupPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetGroupPolicy',
    postActionGetGroupPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
