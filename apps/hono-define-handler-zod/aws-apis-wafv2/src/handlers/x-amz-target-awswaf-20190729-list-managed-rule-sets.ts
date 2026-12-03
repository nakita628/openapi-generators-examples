import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729ListManagedRuleSetsHandler } from '../routes'

export const xAmzTargetAwswaf20190729ListManagedRuleSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets',
  postXAmzTargetAWSWAF20190729ListManagedRuleSetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
