import { Hono } from 'hono'
import { postXAmzTargetAWSEventsListRuleNamesByTargetHandler } from '../routes'

export const xAmzTargetAwsEventsListRuleNamesByTargetHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListRuleNamesByTarget',
  postXAmzTargetAWSEventsListRuleNamesByTargetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
