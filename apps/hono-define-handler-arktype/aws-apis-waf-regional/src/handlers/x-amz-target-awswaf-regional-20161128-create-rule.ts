import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128CreateRuleHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128CreateRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateRule',
  postXAmzTargetAWSWAFRegional20161128CreateRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
