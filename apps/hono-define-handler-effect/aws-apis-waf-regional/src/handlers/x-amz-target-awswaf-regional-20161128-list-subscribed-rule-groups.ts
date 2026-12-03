import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128ListSubscribedRuleGroupsHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128ListSubscribedRuleGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListSubscribedRuleGroups',
  postXAmzTargetAWSWAFRegional20161128ListSubscribedRuleGroupsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
