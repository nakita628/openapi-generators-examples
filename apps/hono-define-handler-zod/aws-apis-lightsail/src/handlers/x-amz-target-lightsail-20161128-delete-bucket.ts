import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DeleteBucketHandler } from '../routes'

export const xAmzTargetLightsail20161128DeleteBucketHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DeleteBucket',
  postXAmzTargetLightsail20161128DeleteBucketHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
