import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128DeleteGeoMatchSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128DeleteGeoMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteGeoMatchSet',
  postXAmzTargetAWSWAFRegional20161128DeleteGeoMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
