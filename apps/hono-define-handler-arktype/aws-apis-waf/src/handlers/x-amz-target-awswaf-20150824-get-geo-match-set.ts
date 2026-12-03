import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824GetGeoMatchSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824GetGeoMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet',
  postXAmzTargetAWSWAF20150824GetGeoMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
