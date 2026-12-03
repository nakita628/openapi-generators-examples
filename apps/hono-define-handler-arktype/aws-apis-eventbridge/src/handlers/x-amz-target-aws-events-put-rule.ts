import { Hono } from 'hono'
import { postXAmzTargetAWSEventsPutRuleHandler } from '../routes'

export const xAmzTargetAwsEventsPutRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.PutRule',
  postXAmzTargetAWSEventsPutRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
