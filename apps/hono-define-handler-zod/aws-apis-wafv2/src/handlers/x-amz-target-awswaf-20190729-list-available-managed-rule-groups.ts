import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupsHandler } from '../routes'

export const xAmzTargetAwswaf20190729ListAvailableManagedRuleGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups',
  postXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
