import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824ListRegexMatchSetsHandler } from '../routes'

export const xAmzTargetAwswaf20150824ListRegexMatchSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets',
  postXAmzTargetAWSWAF20150824ListRegexMatchSetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
