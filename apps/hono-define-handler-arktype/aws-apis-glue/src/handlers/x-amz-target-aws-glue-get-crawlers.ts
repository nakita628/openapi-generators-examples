import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetCrawlersHandler } from '../routes'

export const xAmzTargetAwsGlueGetCrawlersHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetCrawlers',
  postXAmzTargetAWSGlueGetCrawlersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
