import { Hono } from 'hono'
import { postXAmzTargetAWSEventsCreatePartnerEventSourceHandler } from '../routes'

export const xAmzTargetAwsEventsCreatePartnerEventSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.CreatePartnerEventSource',
  postXAmzTargetAWSEventsCreatePartnerEventSourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
