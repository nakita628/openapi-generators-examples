import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824UpdateRateBasedRuleHandler } from '../routes'

export const xAmzTargetAwswaf20150824UpdateRateBasedRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule',
  postXAmzTargetAWSWAF20150824UpdateRateBasedRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
