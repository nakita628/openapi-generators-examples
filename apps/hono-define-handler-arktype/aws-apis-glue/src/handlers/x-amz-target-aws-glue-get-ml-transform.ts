import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetMLTransformHandler } from '../routes'

export const xAmzTargetAwsGlueGetMlTransformHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetMLTransform',
  postXAmzTargetAWSGlueGetMLTransformHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
