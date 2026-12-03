import { Hono } from 'hono'
import { postXAmzTargetAWSEventsDescribeEventBusHandler } from '../routes'

export const xAmzTargetAwsEventsDescribeEventBusHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DescribeEventBus',
  postXAmzTargetAWSEventsDescribeEventBusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
