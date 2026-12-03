import { Hono } from 'hono'
import {
  getActionDescribeEventSubscriptionsHandler,
  postActionDescribeEventSubscriptionsHandler,
} from '../routes'

export const actionDescribeEventSubscriptionsHandler = new Hono()
  .get(
    '/#Action=DescribeEventSubscriptions',
    getActionDescribeEventSubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeEventSubscriptions',
    postActionDescribeEventSubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
