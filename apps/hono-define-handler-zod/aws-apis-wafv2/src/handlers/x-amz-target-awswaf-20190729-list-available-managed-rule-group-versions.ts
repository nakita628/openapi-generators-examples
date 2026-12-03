import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersionsHandler } from '../routes'

export const xAmzTargetAwswaf20190729ListAvailableManagedRuleGroupVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions',
  postXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersionsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
