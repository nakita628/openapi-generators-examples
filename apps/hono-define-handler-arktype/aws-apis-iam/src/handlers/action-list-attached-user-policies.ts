import { Hono } from 'hono'
import {
  getActionListAttachedUserPoliciesHandler,
  postActionListAttachedUserPoliciesHandler,
} from '../routes'

export const actionListAttachedUserPoliciesHandler = new Hono()
  .get(
    '/#Action=ListAttachedUserPolicies',
    getActionListAttachedUserPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListAttachedUserPolicies',
    postActionListAttachedUserPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
