import { Hono } from 'hono'
import { getActionDeleteGroupPolicyHandler, postActionDeleteGroupPolicyHandler } from '../routes'

export const actionDeleteGroupPolicyHandler = new Hono()
  .get(
    '/#Action=DeleteGroupPolicy',
    getActionDeleteGroupPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteGroupPolicy',
    postActionDeleteGroupPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
