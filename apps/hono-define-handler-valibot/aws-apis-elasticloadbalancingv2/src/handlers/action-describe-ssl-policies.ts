import { Hono } from 'hono'
import {
  getActionDescribeSSLPoliciesHandler,
  postActionDescribeSSLPoliciesHandler,
} from '../routes'

export const actionDescribeSslPoliciesHandler = new Hono()
  .get(
    '/#Action=DescribeSSLPolicies',
    getActionDescribeSSLPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeSSLPolicies',
    postActionDescribeSSLPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
