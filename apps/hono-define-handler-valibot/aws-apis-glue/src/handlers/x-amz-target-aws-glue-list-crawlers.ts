import { Hono } from 'hono'
import { postXAmzTargetAWSGlueListCrawlersHandler } from '../routes'

export const xAmzTargetAwsGlueListCrawlersHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListCrawlers',
  postXAmzTargetAWSGlueListCrawlersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
