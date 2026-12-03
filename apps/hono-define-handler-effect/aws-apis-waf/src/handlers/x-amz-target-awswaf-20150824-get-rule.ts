import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824GetRuleHandler } from '../routes'

export const xAmzTargetAwswaf20150824GetRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.GetRule',
  postXAmzTargetAWSWAF20150824GetRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
