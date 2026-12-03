import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128GetRuleHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128GetRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetRule',
  postXAmzTargetAWSWAFRegional20161128GetRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
