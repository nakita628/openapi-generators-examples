import { Hono } from 'hono'
import { postXAmzTargetAWSEventsDeauthorizeConnectionHandler } from '../routes'

export const xAmzTargetAwsEventsDeauthorizeConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DeauthorizeConnection',
  postXAmzTargetAWSEventsDeauthorizeConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
