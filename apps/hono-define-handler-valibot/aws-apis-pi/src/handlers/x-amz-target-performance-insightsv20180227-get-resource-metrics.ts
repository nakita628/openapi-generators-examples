import { Hono } from 'hono'
import { postXAmzTargetPerformanceInsightsv20180227GetResourceMetricsHandler } from '../routes'

export const xAmzTargetPerformanceInsightsv20180227GetResourceMetricsHandler = new Hono().post(
  '/#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics',
  postXAmzTargetPerformanceInsightsv20180227GetResourceMetricsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
