import { Hono } from 'hono'
import {
  getActionDescribeAutoScalingInstancesHandler,
  postActionDescribeAutoScalingInstancesHandler,
} from '../routes'

export const actionDescribeAutoScalingInstancesHandler = new Hono()
  .get(
    '/#Action=DescribeAutoScalingInstances',
    getActionDescribeAutoScalingInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeAutoScalingInstances',
    postActionDescribeAutoScalingInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
