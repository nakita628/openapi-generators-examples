import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128GetSqlInjectionMatchSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128GetSqlInjectionMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetSqlInjectionMatchSet',
  postXAmzTargetAWSWAFRegional20161128GetSqlInjectionMatchSetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
