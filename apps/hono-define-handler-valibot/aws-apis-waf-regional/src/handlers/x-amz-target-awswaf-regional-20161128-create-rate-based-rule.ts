import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128CreateRateBasedRuleHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128CreateRateBasedRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateRateBasedRule',
  postXAmzTargetAWSWAFRegional20161128CreateRateBasedRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
