import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUntagResourceHandler } from '../routes'

export const xAmzTargetAwsGlueUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UntagResource',
  postXAmzTargetAWSGlueUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
