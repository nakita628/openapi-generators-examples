import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceCreateFaqHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceCreateFaqHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.CreateFaq',
  postXAmzTargetAWSKendraFrontendServiceCreateFaqHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
