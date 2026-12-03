import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCreateMLTransformHandler } from '../routes'

export const xAmzTargetAwsGlueCreateMlTransformHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateMLTransform',
  postXAmzTargetAWSGlueCreateMLTransformHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
