import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824ListRuleGroupsHandler } from '../routes'

export const xAmzTargetAwswaf20150824ListRuleGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.ListRuleGroups',
  postXAmzTargetAWSWAF20150824ListRuleGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
