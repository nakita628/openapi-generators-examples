import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128DeleteRuleHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128DeleteRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteRule',
  postXAmzTargetAWSWAFRegional20161128DeleteRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
