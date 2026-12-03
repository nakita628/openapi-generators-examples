import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128CreateRuleGroupHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128CreateRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateRuleGroup',
  postXAmzTargetAWSWAFRegional20161128CreateRuleGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
