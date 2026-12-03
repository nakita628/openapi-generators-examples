import { Hono } from 'hono'
import { postXAmzTargetAWSEventsCreateConnectionHandler } from '../routes'

export const xAmzTargetAwsEventsCreateConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.CreateConnection',
  postXAmzTargetAWSEventsCreateConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
