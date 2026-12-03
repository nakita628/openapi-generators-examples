import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128UpdateGeoMatchSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128UpdateGeoMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.UpdateGeoMatchSet',
  postXAmzTargetAWSWAFRegional20161128UpdateGeoMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
