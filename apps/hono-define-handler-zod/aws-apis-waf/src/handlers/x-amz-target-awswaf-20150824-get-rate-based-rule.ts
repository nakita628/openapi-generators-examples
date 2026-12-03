import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824GetRateBasedRuleHandler } from '../routes'

export const xAmzTargetAwswaf20150824GetRateBasedRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule',
  postXAmzTargetAWSWAF20150824GetRateBasedRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
