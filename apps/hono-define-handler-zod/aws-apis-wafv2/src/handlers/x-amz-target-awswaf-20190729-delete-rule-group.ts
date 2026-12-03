import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729DeleteRuleGroupHandler } from '../routes'

export const xAmzTargetAwswaf20190729DeleteRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup',
  postXAmzTargetAWSWAF20190729DeleteRuleGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
