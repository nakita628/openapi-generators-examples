import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824ListSizeConstraintSetsHandler } from '../routes'

export const xAmzTargetAwswaf20150824ListSizeConstraintSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets',
  postXAmzTargetAWSWAF20150824ListSizeConstraintSetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
