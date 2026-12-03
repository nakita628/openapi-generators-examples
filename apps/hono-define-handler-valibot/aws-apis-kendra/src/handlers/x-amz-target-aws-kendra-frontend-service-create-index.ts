import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceCreateIndexHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceCreateIndexHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.CreateIndex',
  postXAmzTargetAWSKendraFrontendServiceCreateIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
