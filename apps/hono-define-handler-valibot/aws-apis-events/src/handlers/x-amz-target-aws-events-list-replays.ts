import { Hono } from 'hono'
import { postXAmzTargetAWSEventsListReplaysHandler } from '../routes'

export const xAmzTargetAwsEventsListReplaysHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListReplays',
  postXAmzTargetAWSEventsListReplaysHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
