import { Hono } from 'hono'
import { postXAmzTargetAWSGlueStopCrawlerHandler } from '../routes'

export const xAmzTargetAwsGlueStopCrawlerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StopCrawler',
  postXAmzTargetAWSGlueStopCrawlerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
