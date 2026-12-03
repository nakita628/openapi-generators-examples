import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUpdateConnectionHandler } from '../routes'

export const xAmzTargetAwsGlueUpdateConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateConnection',
  postXAmzTargetAWSGlueUpdateConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
