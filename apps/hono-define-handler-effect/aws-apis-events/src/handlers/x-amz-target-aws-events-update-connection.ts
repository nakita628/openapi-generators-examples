import { Hono } from 'hono'
import { postXAmzTargetAWSEventsUpdateConnectionHandler } from '../routes'

export const xAmzTargetAwsEventsUpdateConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.UpdateConnection',
  postXAmzTargetAWSEventsUpdateConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
