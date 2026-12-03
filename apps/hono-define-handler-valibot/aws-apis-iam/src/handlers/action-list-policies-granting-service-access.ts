import { Hono } from 'hono'
import {
  getActionListPoliciesGrantingServiceAccessHandler,
  postActionListPoliciesGrantingServiceAccessHandler,
} from '../routes'

export const actionListPoliciesGrantingServiceAccessHandler = new Hono()
  .get(
    '/#Action=ListPoliciesGrantingServiceAccess',
    getActionListPoliciesGrantingServiceAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListPoliciesGrantingServiceAccess',
    postActionListPoliciesGrantingServiceAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
