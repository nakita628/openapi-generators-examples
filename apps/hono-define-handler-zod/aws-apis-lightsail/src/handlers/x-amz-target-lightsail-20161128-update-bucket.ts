import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128UpdateBucketHandler } from '../routes'

export const xAmzTargetLightsail20161128UpdateBucketHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.UpdateBucket',
  postXAmzTargetLightsail20161128UpdateBucketHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
