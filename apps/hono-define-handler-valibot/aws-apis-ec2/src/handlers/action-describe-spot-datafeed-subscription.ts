import { Hono } from 'hono'
import {
  getActionDescribeSpotDatafeedSubscriptionHandler,
  postActionDescribeSpotDatafeedSubscriptionHandler,
} from '../routes'

export const actionDescribeSpotDatafeedSubscriptionHandler = new Hono()
  .get(
    '/#Action=DescribeSpotDatafeedSubscription',
    getActionDescribeSpotDatafeedSubscriptionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeSpotDatafeedSubscription',
    postActionDescribeSpotDatafeedSubscriptionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
