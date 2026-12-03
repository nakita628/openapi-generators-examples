import { Hono } from 'hono'
import {
  getActionUpdateServiceAccessPoliciesHandler,
  postActionUpdateServiceAccessPoliciesHandler,
} from '../routes'

export const actionUpdateServiceAccessPoliciesHandler = new Hono()
  .get(
    '/#Action=UpdateServiceAccessPolicies',
    getActionUpdateServiceAccessPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateServiceAccessPolicies',
    postActionUpdateServiceAccessPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
