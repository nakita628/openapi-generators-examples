import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824ListSqlInjectionMatchSetsHandler } from '../routes'

export const xAmzTargetAwswaf20150824ListSqlInjectionMatchSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets',
  postXAmzTargetAWSWAF20150824ListSqlInjectionMatchSetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
