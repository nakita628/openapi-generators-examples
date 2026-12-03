import { Hono } from 'hono'
import {
  getActionListAttachedGroupPoliciesHandler,
  postActionListAttachedGroupPoliciesHandler,
} from '../routes'

export const actionListAttachedGroupPoliciesHandler = new Hono()
  .get(
    '/#Action=ListAttachedGroupPolicies',
    getActionListAttachedGroupPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListAttachedGroupPolicies',
    postActionListAttachedGroupPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
