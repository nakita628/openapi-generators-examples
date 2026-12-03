import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824ListGeoMatchSetsHandler } from '../routes'

export const xAmzTargetAwswaf20150824ListGeoMatchSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets',
  postXAmzTargetAWSWAF20150824ListGeoMatchSetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
