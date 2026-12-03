import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824DeleteRuleHandler } from '../routes'

export const xAmzTargetAwswaf20150824DeleteRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.DeleteRule',
  postXAmzTargetAWSWAF20150824DeleteRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
