import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824CreateSqlInjectionMatchSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824CreateSqlInjectionMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet',
  postXAmzTargetAWSWAF20150824CreateSqlInjectionMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
