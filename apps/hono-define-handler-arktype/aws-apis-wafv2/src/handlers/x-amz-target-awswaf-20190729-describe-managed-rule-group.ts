import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729DescribeManagedRuleGroupHandler } from '../routes'

export const xAmzTargetAwswaf20190729DescribeManagedRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup',
  postXAmzTargetAWSWAF20190729DescribeManagedRuleGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
