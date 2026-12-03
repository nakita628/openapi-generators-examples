import { Hono } from 'hono'
import { postXAmzTargetPerformanceInsightsv20180227GetResourceMetadataHandler } from '../routes'

export const xAmzTargetPerformanceInsightsv20180227GetResourceMetadataHandler = new Hono().post(
  '/#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata',
  postXAmzTargetPerformanceInsightsv20180227GetResourceMetadataHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
