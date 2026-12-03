import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824ListRulesHandler } from '../routes'

export const xAmzTargetAwswaf20150824ListRulesHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.ListRules',
  postXAmzTargetAWSWAF20150824ListRulesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
