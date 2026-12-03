import { Hono } from 'hono'
import {
  getActionGetIdentityPoliciesHandler,
  postActionGetIdentityPoliciesHandler,
} from '../routes'

export const actionGetIdentityPoliciesHandler = new Hono()
  .get(
    '/#Action=GetIdentityPolicies',
    getActionGetIdentityPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetIdentityPolicies',
    postActionGetIdentityPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
