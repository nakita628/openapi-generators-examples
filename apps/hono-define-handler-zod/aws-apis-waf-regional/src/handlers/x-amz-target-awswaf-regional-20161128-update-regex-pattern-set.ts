import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128UpdateRegexPatternSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128UpdateRegexPatternSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.UpdateRegexPatternSet',
  postXAmzTargetAWSWAFRegional20161128UpdateRegexPatternSetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
