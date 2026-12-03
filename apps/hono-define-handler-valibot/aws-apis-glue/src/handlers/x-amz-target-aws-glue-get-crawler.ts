import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetCrawlerHandler } from '../routes'

export const xAmzTargetAwsGlueGetCrawlerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetCrawler',
  postXAmzTargetAWSGlueGetCrawlerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
