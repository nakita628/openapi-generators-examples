import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128DeleteSqlInjectionMatchSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128DeleteSqlInjectionMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteSqlInjectionMatchSet',
  postXAmzTargetAWSWAFRegional20161128DeleteSqlInjectionMatchSetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
