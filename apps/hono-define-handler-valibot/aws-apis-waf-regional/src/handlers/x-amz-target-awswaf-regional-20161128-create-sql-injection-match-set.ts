import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128CreateSqlInjectionMatchSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128CreateSqlInjectionMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateSqlInjectionMatchSet',
  postXAmzTargetAWSWAFRegional20161128CreateSqlInjectionMatchSetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
