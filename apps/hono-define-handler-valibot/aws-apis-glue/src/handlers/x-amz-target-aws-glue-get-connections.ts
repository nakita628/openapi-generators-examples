import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetConnectionsHandler } from '../routes'

export const xAmzTargetAwsGlueGetConnectionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetConnections',
  postXAmzTargetAWSGlueGetConnectionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
