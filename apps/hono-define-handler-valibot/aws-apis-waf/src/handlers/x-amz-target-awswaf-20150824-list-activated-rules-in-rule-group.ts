import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824ListActivatedRulesInRuleGroupHandler } from '../routes'

export const xAmzTargetAwswaf20150824ListActivatedRulesInRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup',
  postXAmzTargetAWSWAF20150824ListActivatedRulesInRuleGroupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
