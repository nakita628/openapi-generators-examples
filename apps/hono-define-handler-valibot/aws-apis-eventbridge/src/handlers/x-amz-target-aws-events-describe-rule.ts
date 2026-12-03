import { Hono } from 'hono'
import { postXAmzTargetAWSEventsDescribeRuleHandler } from '../routes'

export const xAmzTargetAwsEventsDescribeRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DescribeRule',
  postXAmzTargetAWSEventsDescribeRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
