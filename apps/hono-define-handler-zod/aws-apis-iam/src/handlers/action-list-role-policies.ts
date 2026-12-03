import { Hono } from 'hono'
import { getActionListRolePoliciesHandler, postActionListRolePoliciesHandler } from '../routes'

export const actionListRolePoliciesHandler = new Hono()
  .get(
    '/#Action=ListRolePolicies',
    getActionListRolePoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListRolePolicies',
    postActionListRolePoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
