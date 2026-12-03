import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128GetGeoMatchSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128GetGeoMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetGeoMatchSet',
  postXAmzTargetAWSWAFRegional20161128GetGeoMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
