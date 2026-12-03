import { Hono } from 'hono'
import { postXAmzTargetAWSEventsDeleteEventBusHandler } from '../routes'

export const xAmzTargetAwsEventsDeleteEventBusHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DeleteEventBus',
  postXAmzTargetAWSEventsDeleteEventBusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
