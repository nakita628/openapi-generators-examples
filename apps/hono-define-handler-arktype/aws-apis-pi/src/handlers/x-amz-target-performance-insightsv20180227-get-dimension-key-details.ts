import { Hono } from 'hono'
import { postXAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetailsHandler } from '../routes'

export const xAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetailsHandler = new Hono().post(
  '/#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails',
  postXAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetailsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
