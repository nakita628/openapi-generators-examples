import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCreateConnectionHandler } from '../routes'

export const xAmzTargetAwsGlueCreateConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateConnection',
  postXAmzTargetAWSGlueCreateConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
