import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824DeleteRuleGroupHandler } from '../routes'

export const xAmzTargetAwswaf20150824DeleteRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup',
  postXAmzTargetAWSWAF20150824DeleteRuleGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
