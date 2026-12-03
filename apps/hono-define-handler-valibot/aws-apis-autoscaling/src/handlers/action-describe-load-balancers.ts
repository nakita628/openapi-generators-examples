import { Hono } from 'hono'
import {
  getActionDescribeLoadBalancersHandler,
  postActionDescribeLoadBalancersHandler,
} from '../routes'

export const actionDescribeLoadBalancersHandler = new Hono()
  .get(
    '/#Action=DescribeLoadBalancers',
    getActionDescribeLoadBalancersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeLoadBalancers',
    postActionDescribeLoadBalancersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
