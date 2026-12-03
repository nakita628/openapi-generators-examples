import { Hono } from 'hono'
import { postXAmzTargetAWSEventsStartReplayHandler } from '../routes'

export const xAmzTargetAwsEventsStartReplayHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.StartReplay',
  postXAmzTargetAWSEventsStartReplayHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
