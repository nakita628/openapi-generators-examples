import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729GetRuleGroupHandler } from '../routes'

export const xAmzTargetAwswaf20190729GetRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.GetRuleGroup',
  postXAmzTargetAWSWAF20190729GetRuleGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
