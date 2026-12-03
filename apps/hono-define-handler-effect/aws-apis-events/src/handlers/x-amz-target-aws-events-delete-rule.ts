import { Hono } from 'hono'
import { postXAmzTargetAWSEventsDeleteRuleHandler } from '../routes'

export const xAmzTargetAwsEventsDeleteRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DeleteRule',
  postXAmzTargetAWSEventsDeleteRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
