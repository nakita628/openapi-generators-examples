import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetConnectionHandler } from '../routes'

export const xAmzTargetAwsGlueGetConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetConnection',
  postXAmzTargetAWSGlueGetConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
