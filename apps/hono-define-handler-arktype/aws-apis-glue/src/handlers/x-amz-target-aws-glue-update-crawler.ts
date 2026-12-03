import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUpdateCrawlerHandler } from '../routes'

export const xAmzTargetAwsGlueUpdateCrawlerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateCrawler',
  postXAmzTargetAWSGlueUpdateCrawlerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
