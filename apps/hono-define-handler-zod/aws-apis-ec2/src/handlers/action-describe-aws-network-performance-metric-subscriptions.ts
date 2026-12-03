import { Hono } from 'hono'
import {
  getActionDescribeAwsNetworkPerformanceMetricSubscriptionsHandler,
  postActionDescribeAwsNetworkPerformanceMetricSubscriptionsHandler,
} from '../routes'

export const actionDescribeAwsNetworkPerformanceMetricSubscriptionsHandler = new Hono()
  .get(
    '/#Action=DescribeAwsNetworkPerformanceMetricSubscriptions',
    getActionDescribeAwsNetworkPerformanceMetricSubscriptionsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/#Action=DescribeAwsNetworkPerformanceMetricSubscriptions',
    postActionDescribeAwsNetworkPerformanceMetricSubscriptionsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
