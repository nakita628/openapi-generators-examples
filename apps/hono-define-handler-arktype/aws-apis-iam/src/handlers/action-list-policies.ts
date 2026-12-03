import { Hono } from 'hono'
import { getActionListPoliciesHandler, postActionListPoliciesHandler } from '../routes'

export const actionListPoliciesHandler = new Hono()
  .get(
    '/#Action=ListPolicies',
    getActionListPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListPolicies',
    postActionListPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
