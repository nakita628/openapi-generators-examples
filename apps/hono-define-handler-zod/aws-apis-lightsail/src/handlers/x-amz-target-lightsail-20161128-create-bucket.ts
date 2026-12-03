import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateBucketHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateBucketHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CreateBucket',
  postXAmzTargetLightsail20161128CreateBucketHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
