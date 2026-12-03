import { Hono } from 'hono'
import { postXAmzTargetAWSEventsDescribeApiDestinationHandler } from '../routes'

export const xAmzTargetAwsEventsDescribeApiDestinationHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DescribeApiDestination',
  postXAmzTargetAWSEventsDescribeApiDestinationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
