import { Hono } from 'hono'
import { postXAmzTargetAWSEventsListEventSourcesHandler } from '../routes'

export const xAmzTargetAwsEventsListEventSourcesHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListEventSources',
  postXAmzTargetAWSEventsListEventSourcesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
