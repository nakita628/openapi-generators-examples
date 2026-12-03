import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128ListRegexPatternSetsHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128ListRegexPatternSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListRegexPatternSets',
  postXAmzTargetAWSWAFRegional20161128ListRegexPatternSetsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
