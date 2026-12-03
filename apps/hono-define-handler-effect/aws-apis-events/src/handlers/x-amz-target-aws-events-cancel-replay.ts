import { Hono } from 'hono'
import { postXAmzTargetAWSEventsCancelReplayHandler } from '../routes'

export const xAmzTargetAwsEventsCancelReplayHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.CancelReplay',
  postXAmzTargetAWSEventsCancelReplayHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
