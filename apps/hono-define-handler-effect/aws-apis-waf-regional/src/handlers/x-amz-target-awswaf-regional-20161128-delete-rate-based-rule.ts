import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128DeleteRateBasedRuleHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128DeleteRateBasedRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteRateBasedRule',
  postXAmzTargetAWSWAFRegional20161128DeleteRateBasedRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
