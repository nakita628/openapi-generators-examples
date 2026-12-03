import { Hono } from 'hono'
import { postXAmzTargetAWSGlueListCrawlsHandler } from '../routes'

export const xAmzTargetAwsGlueListCrawlsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListCrawls',
  postXAmzTargetAWSGlueListCrawlsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
