import { Hono } from 'hono'
import {
  getActionDescribeLoadBalancerPolicyTypesHandler,
  postActionDescribeLoadBalancerPolicyTypesHandler,
} from '../routes'

export const actionDescribeLoadBalancerPolicyTypesHandler = new Hono()
  .get(
    '/#Action=DescribeLoadBalancerPolicyTypes',
    getActionDescribeLoadBalancerPolicyTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeLoadBalancerPolicyTypes',
    postActionDescribeLoadBalancerPolicyTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
