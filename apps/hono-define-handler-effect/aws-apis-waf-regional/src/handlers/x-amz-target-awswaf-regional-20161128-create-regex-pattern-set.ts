import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128CreateRegexPatternSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128CreateRegexPatternSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateRegexPatternSet',
  postXAmzTargetAWSWAFRegional20161128CreateRegexPatternSetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
