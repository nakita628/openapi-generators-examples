import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128UpdateRuleHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128UpdateRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.UpdateRule',
  postXAmzTargetAWSWAFRegional20161128UpdateRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
