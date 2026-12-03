import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824UpdateRuleHandler } from '../routes'

export const xAmzTargetAwswaf20150824UpdateRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.UpdateRule',
  postXAmzTargetAWSWAF20150824UpdateRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
