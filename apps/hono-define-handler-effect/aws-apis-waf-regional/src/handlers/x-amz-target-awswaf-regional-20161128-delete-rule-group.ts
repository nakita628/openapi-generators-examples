import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128DeleteRuleGroupHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128DeleteRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteRuleGroup',
  postXAmzTargetAWSWAFRegional20161128DeleteRuleGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
