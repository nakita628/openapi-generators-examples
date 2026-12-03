import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824CreateRuleGroupHandler } from '../routes'

export const xAmzTargetAwswaf20150824CreateRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup',
  postXAmzTargetAWSWAF20150824CreateRuleGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
