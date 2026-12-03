import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteConnectionHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteConnection',
  postXAmzTargetAWSGlueDeleteConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
