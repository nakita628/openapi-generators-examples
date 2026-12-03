import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128ListRateBasedRulesHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128ListRateBasedRulesHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListRateBasedRules',
  postXAmzTargetAWSWAFRegional20161128ListRateBasedRulesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
