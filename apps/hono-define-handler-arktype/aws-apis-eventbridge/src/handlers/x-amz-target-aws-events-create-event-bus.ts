import { Hono } from 'hono'
import { postXAmzTargetAWSEventsCreateEventBusHandler } from '../routes'

export const xAmzTargetAwsEventsCreateEventBusHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.CreateEventBus',
  postXAmzTargetAWSEventsCreateEventBusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
