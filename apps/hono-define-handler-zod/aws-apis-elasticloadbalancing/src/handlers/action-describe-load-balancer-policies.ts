import { Hono } from 'hono'
import {
  getActionDescribeLoadBalancerPoliciesHandler,
  postActionDescribeLoadBalancerPoliciesHandler,
} from '../routes'

export const actionDescribeLoadBalancerPoliciesHandler = new Hono()
  .get(
    '/#Action=DescribeLoadBalancerPolicies',
    getActionDescribeLoadBalancerPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeLoadBalancerPolicies',
    postActionDescribeLoadBalancerPoliciesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
