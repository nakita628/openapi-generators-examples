import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824CreateGeoMatchSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824CreateGeoMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet',
  postXAmzTargetAWSWAF20150824CreateGeoMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
