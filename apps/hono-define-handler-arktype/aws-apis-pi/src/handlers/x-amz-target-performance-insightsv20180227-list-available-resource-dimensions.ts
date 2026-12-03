import { Hono } from 'hono'
import { postXAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensionsHandler } from '../routes'

export const xAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensionsHandler =
  new Hono().post(
    '/#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions',
    postXAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensionsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
