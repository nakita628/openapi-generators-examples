import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteCrawlerHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteCrawlerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteCrawler',
  postXAmzTargetAWSGlueDeleteCrawlerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
