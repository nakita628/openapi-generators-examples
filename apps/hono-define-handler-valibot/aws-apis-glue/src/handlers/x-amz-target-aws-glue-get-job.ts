import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetJobHandler } from '../routes'

export const xAmzTargetAwsGlueGetJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetJob',
  postXAmzTargetAWSGlueGetJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
