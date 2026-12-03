import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824ListXssMatchSetsHandler } from '../routes'

export const xAmzTargetAwswaf20150824ListXssMatchSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets',
  postXAmzTargetAWSWAF20150824ListXssMatchSetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
