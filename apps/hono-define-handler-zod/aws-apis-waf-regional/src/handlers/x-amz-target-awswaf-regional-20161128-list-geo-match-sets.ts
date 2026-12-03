import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128ListGeoMatchSetsHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128ListGeoMatchSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListGeoMatchSets',
  postXAmzTargetAWSWAFRegional20161128ListGeoMatchSetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
