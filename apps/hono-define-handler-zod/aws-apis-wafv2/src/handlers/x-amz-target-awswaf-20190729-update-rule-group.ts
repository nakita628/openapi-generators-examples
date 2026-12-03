import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729UpdateRuleGroupHandler } from '../routes'

export const xAmzTargetAwswaf20190729UpdateRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup',
  postXAmzTargetAWSWAF20190729UpdateRuleGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
