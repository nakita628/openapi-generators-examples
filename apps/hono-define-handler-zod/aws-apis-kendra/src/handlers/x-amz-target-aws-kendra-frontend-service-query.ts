import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceQueryHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceQueryHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.Query',
  postXAmzTargetAWSKendraFrontendServiceQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
