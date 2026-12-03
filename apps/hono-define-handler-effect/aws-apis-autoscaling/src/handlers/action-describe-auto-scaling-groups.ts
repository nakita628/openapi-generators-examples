import { Hono } from 'hono'
import {
  getActionDescribeAutoScalingGroupsHandler,
  postActionDescribeAutoScalingGroupsHandler,
} from '../routes'

export const actionDescribeAutoScalingGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeAutoScalingGroups',
    getActionDescribeAutoScalingGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeAutoScalingGroups',
    postActionDescribeAutoScalingGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
