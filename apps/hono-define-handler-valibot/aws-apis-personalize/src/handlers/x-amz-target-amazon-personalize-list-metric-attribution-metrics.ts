import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeListMetricAttributionMetricsHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeListMetricAttributionMetricsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListMetricAttributionMetrics',
  postXAmzTargetAmazonPersonalizeListMetricAttributionMetricsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
