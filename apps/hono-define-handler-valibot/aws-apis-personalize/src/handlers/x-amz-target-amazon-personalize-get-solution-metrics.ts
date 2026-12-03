import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeGetSolutionMetricsHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeGetSolutionMetricsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.GetSolutionMetrics',
  postXAmzTargetAmazonPersonalizeGetSolutionMetricsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
