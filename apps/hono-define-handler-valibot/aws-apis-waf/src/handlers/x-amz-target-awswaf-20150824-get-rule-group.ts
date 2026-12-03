import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824GetRuleGroupHandler } from '../routes'

export const xAmzTargetAwswaf20150824GetRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.GetRuleGroup',
  postXAmzTargetAWSWAF20150824GetRuleGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
