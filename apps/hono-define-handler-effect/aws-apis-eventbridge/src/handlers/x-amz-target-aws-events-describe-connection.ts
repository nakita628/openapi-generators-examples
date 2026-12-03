import { Hono } from 'hono'
import { postXAmzTargetAWSEventsDescribeConnectionHandler } from '../routes'

export const xAmzTargetAwsEventsDescribeConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DescribeConnection',
  postXAmzTargetAWSEventsDescribeConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
