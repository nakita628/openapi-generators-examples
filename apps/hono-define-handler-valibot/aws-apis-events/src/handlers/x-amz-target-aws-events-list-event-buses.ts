import { Hono } from 'hono'
import { postXAmzTargetAWSEventsListEventBusesHandler } from '../routes'

export const xAmzTargetAwsEventsListEventBusesHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListEventBuses',
  postXAmzTargetAWSEventsListEventBusesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
