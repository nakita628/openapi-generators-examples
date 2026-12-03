import { Hono } from 'hono'
import {
  getActionDescribeInstanceEventNotificationAttributesHandler,
  postActionDescribeInstanceEventNotificationAttributesHandler,
} from '../routes'

export const actionDescribeInstanceEventNotificationAttributesHandler = new Hono()
  .get(
    '/#Action=DescribeInstanceEventNotificationAttributes',
    getActionDescribeInstanceEventNotificationAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeInstanceEventNotificationAttributes',
    postActionDescribeInstanceEventNotificationAttributesHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
