import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128ListRulesHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128ListRulesHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListRules',
  postXAmzTargetAWSWAFRegional20161128ListRulesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
