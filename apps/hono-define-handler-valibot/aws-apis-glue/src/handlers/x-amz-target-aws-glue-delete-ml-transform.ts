import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteMLTransformHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteMlTransformHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteMLTransform',
  postXAmzTargetAWSGlueDeleteMLTransformHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
