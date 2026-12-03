import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetMLTransformsHandler } from '../routes'

export const xAmzTargetAwsGlueGetMlTransformsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetMLTransforms',
  postXAmzTargetAWSGlueGetMLTransformsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
