import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824GetSqlInjectionMatchSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824GetSqlInjectionMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet',
  postXAmzTargetAWSWAF20150824GetSqlInjectionMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
