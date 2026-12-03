import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceTagResourceHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.TagResource',
  postXAmzTargetAWSKendraFrontendServiceTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
