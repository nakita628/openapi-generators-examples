import { Hono } from 'hono'
import {
  getActionDisableAwsNetworkPerformanceMetricSubscriptionHandler,
  postActionDisableAwsNetworkPerformanceMetricSubscriptionHandler,
} from '../routes'

export const actionDisableAwsNetworkPerformanceMetricSubscriptionHandler = new Hono()
  .get(
    '/#Action=DisableAwsNetworkPerformanceMetricSubscription',
    getActionDisableAwsNetworkPerformanceMetricSubscriptionHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/#Action=DisableAwsNetworkPerformanceMetricSubscription',
    postActionDisableAwsNetworkPerformanceMetricSubscriptionHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
