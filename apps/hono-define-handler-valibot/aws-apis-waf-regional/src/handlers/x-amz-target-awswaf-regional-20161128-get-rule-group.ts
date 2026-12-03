import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128GetRuleGroupHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128GetRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetRuleGroup',
  postXAmzTargetAWSWAFRegional20161128GetRuleGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
