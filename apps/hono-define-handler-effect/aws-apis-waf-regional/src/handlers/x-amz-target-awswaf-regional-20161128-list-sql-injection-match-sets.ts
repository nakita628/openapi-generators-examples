import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128ListSqlInjectionMatchSetsHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128ListSqlInjectionMatchSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListSqlInjectionMatchSets',
  postXAmzTargetAWSWAFRegional20161128ListSqlInjectionMatchSetsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
