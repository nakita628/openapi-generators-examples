import { Hono } from 'hono'
import {
  getActionListIdentityPoliciesHandler,
  postActionListIdentityPoliciesHandler,
} from '../routes'

export const actionListIdentityPoliciesHandler = new Hono()
  .get(
    '/#Action=ListIdentityPolicies',
    getActionListIdentityPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListIdentityPolicies',
    postActionListIdentityPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
