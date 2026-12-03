import { Hono } from 'hono'
import {
  getActionDescribeLoadBalancerTargetGroupsHandler,
  postActionDescribeLoadBalancerTargetGroupsHandler,
} from '../routes'

export const actionDescribeLoadBalancerTargetGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeLoadBalancerTargetGroups',
    getActionDescribeLoadBalancerTargetGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeLoadBalancerTargetGroups',
    postActionDescribeLoadBalancerTargetGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
