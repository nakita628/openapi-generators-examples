import { Hono } from 'hono'
import { postXAmzTargetAWSEventsDeleteConnectionHandler } from '../routes'

export const xAmzTargetAwsEventsDeleteConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DeleteConnection',
  postXAmzTargetAWSEventsDeleteConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
