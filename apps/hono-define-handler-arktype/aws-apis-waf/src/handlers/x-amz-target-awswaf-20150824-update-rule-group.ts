import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824UpdateRuleGroupHandler } from '../routes'

export const xAmzTargetAwswaf20150824UpdateRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup',
  postXAmzTargetAWSWAF20150824UpdateRuleGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
