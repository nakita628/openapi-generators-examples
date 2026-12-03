import { Hono } from 'hono'
import {
  getActionDescribeLoadBalancerAttributesHandler,
  postActionDescribeLoadBalancerAttributesHandler,
} from '../routes'

export const actionDescribeLoadBalancerAttributesHandler = new Hono()
  .get(
    '/#Action=DescribeLoadBalancerAttributes',
    getActionDescribeLoadBalancerAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeLoadBalancerAttributes',
    postActionDescribeLoadBalancerAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
