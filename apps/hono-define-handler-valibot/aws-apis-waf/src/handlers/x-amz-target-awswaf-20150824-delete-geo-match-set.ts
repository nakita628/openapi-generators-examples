import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824DeleteGeoMatchSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824DeleteGeoMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet',
  postXAmzTargetAWSWAF20150824DeleteGeoMatchSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
