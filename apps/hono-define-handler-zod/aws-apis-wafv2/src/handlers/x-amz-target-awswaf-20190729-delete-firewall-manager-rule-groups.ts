import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroupsHandler } from '../routes'

export const xAmzTargetAwswaf20190729DeleteFirewallManagerRuleGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups',
  postXAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroupsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
