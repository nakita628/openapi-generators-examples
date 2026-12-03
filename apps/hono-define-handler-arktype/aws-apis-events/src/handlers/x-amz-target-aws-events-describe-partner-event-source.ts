import { Hono } from 'hono'
import { postXAmzTargetAWSEventsDescribePartnerEventSourceHandler } from '../routes'

export const xAmzTargetAwsEventsDescribePartnerEventSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DescribePartnerEventSource',
  postXAmzTargetAWSEventsDescribePartnerEventSourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
