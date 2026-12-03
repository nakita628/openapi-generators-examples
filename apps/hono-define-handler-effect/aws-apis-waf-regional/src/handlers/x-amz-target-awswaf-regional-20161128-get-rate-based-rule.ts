import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128GetRateBasedRuleHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128GetRateBasedRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetRateBasedRule',
  postXAmzTargetAWSWAFRegional20161128GetRateBasedRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
