import { Hono } from 'hono'
import { postXAmzTargetAWSEventsListRulesHandler } from '../routes'

export const xAmzTargetAwsEventsListRulesHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListRules',
  postXAmzTargetAWSEventsListRulesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
