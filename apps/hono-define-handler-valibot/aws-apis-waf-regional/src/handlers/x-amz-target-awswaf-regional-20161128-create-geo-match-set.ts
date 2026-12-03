import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128CreateGeoMatchSetHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128CreateGeoMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateGeoMatchSet',
  postXAmzTargetAWSWAFRegional20161128CreateGeoMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
