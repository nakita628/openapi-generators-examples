import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824CreateRateBasedRuleHandler } from '../routes'

export const xAmzTargetAwswaf20150824CreateRateBasedRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule',
  postXAmzTargetAWSWAF20150824CreateRateBasedRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
