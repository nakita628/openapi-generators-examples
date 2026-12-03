import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824UpdateGeoMatchSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824UpdateGeoMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet',
  postXAmzTargetAWSWAF20150824UpdateGeoMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
