import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128UpdateRuleGroupHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128UpdateRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.UpdateRuleGroup',
  postXAmzTargetAWSWAFRegional20161128UpdateRuleGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
