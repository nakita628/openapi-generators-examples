import { Hono } from 'hono'
import {
  getActionDescribeServiceAccessPoliciesHandler,
  postActionDescribeServiceAccessPoliciesHandler,
} from '../routes'

export const actionDescribeServiceAccessPoliciesHandler = new Hono()
  .get(
    '/#Action=DescribeServiceAccessPolicies',
    getActionDescribeServiceAccessPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeServiceAccessPolicies',
    postActionDescribeServiceAccessPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
