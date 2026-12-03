import { Hono } from 'hono'
import { postXAmzTargetAWSGlueTagResourceHandler } from '../routes'

export const xAmzTargetAwsGlueTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.TagResource',
  postXAmzTargetAWSGlueTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
