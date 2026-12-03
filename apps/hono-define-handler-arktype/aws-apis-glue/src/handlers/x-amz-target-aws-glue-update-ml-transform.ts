import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUpdateMLTransformHandler } from '../routes'

export const xAmzTargetAwsGlueUpdateMlTransformHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateMLTransform',
  postXAmzTargetAWSGlueUpdateMLTransformHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
