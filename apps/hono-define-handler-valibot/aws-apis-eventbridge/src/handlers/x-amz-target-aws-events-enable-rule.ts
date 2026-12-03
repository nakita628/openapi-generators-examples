import { Hono } from 'hono'
import { postXAmzTargetAWSEventsEnableRuleHandler } from '../routes'

export const xAmzTargetAwsEventsEnableRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.EnableRule',
  postXAmzTargetAWSEventsEnableRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
