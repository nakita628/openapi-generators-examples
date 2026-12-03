import { Hono } from 'hono'
import { postXAmzTargetAWSEventsDeactivateEventSourceHandler } from '../routes'

export const xAmzTargetAwsEventsDeactivateEventSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DeactivateEventSource',
  postXAmzTargetAWSEventsDeactivateEventSourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
