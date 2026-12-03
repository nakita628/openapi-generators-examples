import { Hono } from 'hono'
import { postXAmzTargetAWSEventsListConnectionsHandler } from '../routes'

export const xAmzTargetAwsEventsListConnectionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListConnections',
  postXAmzTargetAWSEventsListConnectionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
