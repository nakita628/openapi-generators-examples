import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCreateCrawlerHandler } from '../routes'

export const xAmzTargetAwsGlueCreateCrawlerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateCrawler',
  postXAmzTargetAWSGlueCreateCrawlerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
