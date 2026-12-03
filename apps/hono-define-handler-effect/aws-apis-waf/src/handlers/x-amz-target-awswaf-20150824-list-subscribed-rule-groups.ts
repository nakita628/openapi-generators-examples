import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824ListSubscribedRuleGroupsHandler } from '../routes'

export const xAmzTargetAwswaf20150824ListSubscribedRuleGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups',
  postXAmzTargetAWSWAF20150824ListSubscribedRuleGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
