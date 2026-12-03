import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128SetResourceAccessForBucketHandler } from '../routes'

export const xAmzTargetLightsail20161128SetResourceAccessForBucketHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.SetResourceAccessForBucket',
  postXAmzTargetLightsail20161128SetResourceAccessForBucketHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
