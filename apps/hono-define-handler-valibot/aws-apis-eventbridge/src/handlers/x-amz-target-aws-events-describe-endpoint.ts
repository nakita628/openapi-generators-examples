import { Hono } from 'hono'
import { postXAmzTargetAWSEventsDescribeEndpointHandler } from '../routes'

export const xAmzTargetAwsEventsDescribeEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DescribeEndpoint',
  postXAmzTargetAWSEventsDescribeEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
