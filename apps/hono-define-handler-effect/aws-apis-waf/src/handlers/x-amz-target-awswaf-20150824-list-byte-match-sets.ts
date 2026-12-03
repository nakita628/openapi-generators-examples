import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824ListByteMatchSetsHandler } from '../routes'

export const xAmzTargetAwswaf20150824ListByteMatchSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets',
  postXAmzTargetAWSWAF20150824ListByteMatchSetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
