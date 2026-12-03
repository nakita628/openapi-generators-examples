import { Hono } from 'hono'
import { postXAmzTargetAWSEventsDeletePartnerEventSourceHandler } from '../routes'

export const xAmzTargetAwsEventsDeletePartnerEventSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DeletePartnerEventSource',
  postXAmzTargetAWSEventsDeletePartnerEventSourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
