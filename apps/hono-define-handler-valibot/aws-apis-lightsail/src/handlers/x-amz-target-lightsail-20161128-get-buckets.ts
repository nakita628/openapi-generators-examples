import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetBucketsHandler } from '../routes'

export const xAmzTargetLightsail20161128GetBucketsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetBuckets',
  postXAmzTargetLightsail20161128GetBucketsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
