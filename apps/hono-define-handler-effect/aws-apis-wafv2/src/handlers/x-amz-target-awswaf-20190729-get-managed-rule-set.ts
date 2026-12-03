import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729GetManagedRuleSetHandler } from '../routes'

export const xAmzTargetAwswaf20190729GetManagedRuleSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet',
  postXAmzTargetAWSWAF20190729GetManagedRuleSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
