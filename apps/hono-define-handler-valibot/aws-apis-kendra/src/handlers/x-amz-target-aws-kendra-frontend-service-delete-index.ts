import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceDeleteIndexHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceDeleteIndexHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.DeleteIndex',
  postXAmzTargetAWSKendraFrontendServiceDeleteIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
