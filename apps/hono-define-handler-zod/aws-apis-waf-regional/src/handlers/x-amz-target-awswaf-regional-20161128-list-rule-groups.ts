import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128ListRuleGroupsHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128ListRuleGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListRuleGroups',
  postXAmzTargetAWSWAFRegional20161128ListRuleGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
