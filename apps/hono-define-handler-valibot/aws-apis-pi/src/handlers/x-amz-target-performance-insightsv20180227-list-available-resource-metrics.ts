import { Hono } from 'hono'
import { postXAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetricsHandler } from '../routes'

export const xAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetricsHandler =
  new Hono().post(
    '/#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics',
    postXAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetricsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
