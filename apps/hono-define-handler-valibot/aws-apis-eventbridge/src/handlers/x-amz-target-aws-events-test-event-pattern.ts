import { Hono } from 'hono'
import { postXAmzTargetAWSEventsTestEventPatternHandler } from '../routes'

export const xAmzTargetAwsEventsTestEventPatternHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.TestEventPattern',
  postXAmzTargetAWSEventsTestEventPatternHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
