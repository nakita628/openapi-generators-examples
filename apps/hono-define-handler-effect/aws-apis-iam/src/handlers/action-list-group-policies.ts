import { Hono } from 'hono'
import { getActionListGroupPoliciesHandler, postActionListGroupPoliciesHandler } from '../routes'

export const actionListGroupPoliciesHandler = new Hono()
  .get(
    '/#Action=ListGroupPolicies',
    getActionListGroupPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListGroupPolicies',
    postActionListGroupPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
