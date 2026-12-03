import { Hono } from 'hono'
import { postXAmzTargetAWSEventsDescribeEventSourceHandler } from '../routes'

export const xAmzTargetAwsEventsDescribeEventSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DescribeEventSource',
  postXAmzTargetAWSEventsDescribeEventSourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
