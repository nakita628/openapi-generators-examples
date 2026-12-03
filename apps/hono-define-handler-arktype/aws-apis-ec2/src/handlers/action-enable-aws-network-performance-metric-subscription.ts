import { Hono } from 'hono'
import {
  getActionEnableAwsNetworkPerformanceMetricSubscriptionHandler,
  postActionEnableAwsNetworkPerformanceMetricSubscriptionHandler,
} from '../routes'

export const actionEnableAwsNetworkPerformanceMetricSubscriptionHandler = new Hono()
  .get(
    '/#Action=EnableAwsNetworkPerformanceMetricSubscription',
    getActionEnableAwsNetworkPerformanceMetricSubscriptionHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/#Action=EnableAwsNetworkPerformanceMetricSubscription',
    postActionEnableAwsNetworkPerformanceMetricSubscriptionHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
