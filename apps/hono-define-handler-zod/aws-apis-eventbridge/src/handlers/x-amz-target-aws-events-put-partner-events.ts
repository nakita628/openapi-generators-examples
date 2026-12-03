import { Hono } from 'hono'
import { postXAmzTargetAWSEventsPutPartnerEventsHandler } from '../routes'

export const xAmzTargetAwsEventsPutPartnerEventsHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.PutPartnerEvents',
  postXAmzTargetAWSEventsPutPartnerEventsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
