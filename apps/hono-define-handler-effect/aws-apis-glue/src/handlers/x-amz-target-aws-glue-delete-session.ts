import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteSessionHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteSessionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteSession',
  postXAmzTargetAWSGlueDeleteSessionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
