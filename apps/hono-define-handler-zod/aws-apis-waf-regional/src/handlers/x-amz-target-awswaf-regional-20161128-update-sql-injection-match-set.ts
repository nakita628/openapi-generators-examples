import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128UpdateSqlInjectionMatchSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128UpdateSqlInjectionMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.UpdateSqlInjectionMatchSet',
  postXAmzTargetAWSWAFRegional20161128UpdateSqlInjectionMatchSetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
