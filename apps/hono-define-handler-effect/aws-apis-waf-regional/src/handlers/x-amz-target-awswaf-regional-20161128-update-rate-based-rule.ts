import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128UpdateRateBasedRuleHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128UpdateRateBasedRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.UpdateRateBasedRule',
  postXAmzTargetAWSWAFRegional20161128UpdateRateBasedRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
