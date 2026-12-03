import { Hono } from 'hono'
import { postXAmzTargetAWSEventsListTargetsByRuleHandler } from '../routes'

export const xAmzTargetAwsEventsListTargetsByRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListTargetsByRule',
  postXAmzTargetAWSEventsListTargetsByRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
