import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128DeleteRegexPatternSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128DeleteRegexPatternSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteRegexPatternSet',
  postXAmzTargetAWSWAFRegional20161128DeleteRegexPatternSetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
