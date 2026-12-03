import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceDeleteFaqHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceDeleteFaqHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.DeleteFaq',
  postXAmzTargetAWSKendraFrontendServiceDeleteFaqHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
