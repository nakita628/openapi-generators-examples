import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceUntagResourceHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.UntagResource',
  postXAmzTargetAWSKendraFrontendServiceUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
