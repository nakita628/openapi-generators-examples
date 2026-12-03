import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceUpdateIndexHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceUpdateIndexHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.UpdateIndex',
  postXAmzTargetAWSKendraFrontendServiceUpdateIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
