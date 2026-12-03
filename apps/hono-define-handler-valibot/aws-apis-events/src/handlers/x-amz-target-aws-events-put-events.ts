import { Hono } from 'hono'
import { postXAmzTargetAWSEventsPutEventsHandler } from '../routes'

export const xAmzTargetAwsEventsPutEventsHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.PutEvents',
  postXAmzTargetAWSEventsPutEventsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
