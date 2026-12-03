import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824DeleteSqlInjectionMatchSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824DeleteSqlInjectionMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet',
  postXAmzTargetAWSWAF20150824DeleteSqlInjectionMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
