import { Hono } from 'hono'
import { postXAmzTargetAWSGlueStartCrawlerHandler } from '../routes'

export const xAmzTargetAwsGlueStartCrawlerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartCrawler',
  postXAmzTargetAWSGlueStartCrawlerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
