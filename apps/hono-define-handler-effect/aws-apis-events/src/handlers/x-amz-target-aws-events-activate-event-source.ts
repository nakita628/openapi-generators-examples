import { Hono } from 'hono'
import { postXAmzTargetAWSEventsActivateEventSourceHandler } from '../routes'

export const xAmzTargetAwsEventsActivateEventSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ActivateEventSource',
  postXAmzTargetAWSEventsActivateEventSourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
