import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824DeleteRateBasedRuleHandler } from '../routes'

export const xAmzTargetAwswaf20150824DeleteRateBasedRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule',
  postXAmzTargetAWSWAF20150824DeleteRateBasedRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
