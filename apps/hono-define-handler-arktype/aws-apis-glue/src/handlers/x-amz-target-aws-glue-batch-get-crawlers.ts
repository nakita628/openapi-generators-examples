import { Hono } from 'hono'
import { postXAmzTargetAWSGlueBatchGetCrawlersHandler } from '../routes'

export const xAmzTargetAwsGlueBatchGetCrawlersHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchGetCrawlers',
  postXAmzTargetAWSGlueBatchGetCrawlersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
