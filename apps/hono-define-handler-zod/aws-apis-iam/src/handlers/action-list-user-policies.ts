import { Hono } from 'hono'
import { getActionListUserPoliciesHandler, postActionListUserPoliciesHandler } from '../routes'

export const actionListUserPoliciesHandler = new Hono()
  .get(
    '/#Action=ListUserPolicies',
    getActionListUserPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListUserPolicies',
    postActionListUserPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
