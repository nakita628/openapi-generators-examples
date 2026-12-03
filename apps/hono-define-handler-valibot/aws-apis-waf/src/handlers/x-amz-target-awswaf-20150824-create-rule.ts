import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824CreateRuleHandler } from '../routes'

export const xAmzTargetAwswaf20150824CreateRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.CreateRule',
  postXAmzTargetAWSWAF20150824CreateRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
