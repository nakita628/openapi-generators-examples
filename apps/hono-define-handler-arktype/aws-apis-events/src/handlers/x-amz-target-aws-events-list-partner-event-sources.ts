import { Hono } from 'hono'
import { postXAmzTargetAWSEventsListPartnerEventSourcesHandler } from '../routes'

export const xAmzTargetAwsEventsListPartnerEventSourcesHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListPartnerEventSources',
  postXAmzTargetAWSEventsListPartnerEventSourcesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
