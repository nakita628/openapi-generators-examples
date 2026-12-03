import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128ListRegexMatchSetsHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128ListRegexMatchSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListRegexMatchSets',
  postXAmzTargetAWSWAFRegional20161128ListRegexMatchSetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
