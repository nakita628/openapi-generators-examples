import { Hono } from 'hono'
import {
  getActionDescribeAutoScalingNotificationTypesHandler,
  postActionDescribeAutoScalingNotificationTypesHandler,
} from '../routes'

export const actionDescribeAutoScalingNotificationTypesHandler = new Hono()
  .get(
    '/#Action=DescribeAutoScalingNotificationTypes',
    getActionDescribeAutoScalingNotificationTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeAutoScalingNotificationTypes',
    postActionDescribeAutoScalingNotificationTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
