import { Hono } from 'hono'
import { postXAmzTargetAWSEventsDescribeReplayHandler } from '../routes'

export const xAmzTargetAwsEventsDescribeReplayHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DescribeReplay',
  postXAmzTargetAWSEventsDescribeReplayHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
