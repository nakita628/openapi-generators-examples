import { Hono } from 'hono'
import { postXAmzTargetAWSEventsDisableRuleHandler } from '../routes'

export const xAmzTargetAwsEventsDisableRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DisableRule',
  postXAmzTargetAWSEventsDisableRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
