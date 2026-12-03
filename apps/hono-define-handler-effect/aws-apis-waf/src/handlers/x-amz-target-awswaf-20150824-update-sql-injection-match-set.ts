import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824UpdateSqlInjectionMatchSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824UpdateSqlInjectionMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet',
  postXAmzTargetAWSWAF20150824UpdateSqlInjectionMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
