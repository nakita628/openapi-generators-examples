import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128GetRegexPatternSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128GetRegexPatternSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetRegexPatternSet',
  postXAmzTargetAWSWAFRegional20161128GetRegexPatternSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
