import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetCrawlerMetricsHandler } from '../routes'

export const xAmzTargetAwsGlueGetCrawlerMetricsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetCrawlerMetrics',
  postXAmzTargetAWSGlueGetCrawlerMetricsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
