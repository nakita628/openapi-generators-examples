import { Hono } from 'hono'
import { postXAmzTargetAWSEventsListApiDestinationsHandler } from '../routes'

export const xAmzTargetAwsEventsListApiDestinationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListApiDestinations',
  postXAmzTargetAWSEventsListApiDestinationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
