import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729ListRuleGroupsHandler } from '../routes'

export const xAmzTargetAwswaf20190729ListRuleGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.ListRuleGroups',
  postXAmzTargetAWSWAF20190729ListRuleGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
