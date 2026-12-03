import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729CreateRuleGroupHandler } from '../routes'

export const xAmzTargetAwswaf20190729CreateRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup',
  postXAmzTargetAWSWAF20190729CreateRuleGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
