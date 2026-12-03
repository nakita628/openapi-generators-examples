import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128ListActivatedRulesInRuleGroupHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128ListActivatedRulesInRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListActivatedRulesInRuleGroup',
  postXAmzTargetAWSWAFRegional20161128ListActivatedRulesInRuleGroupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
