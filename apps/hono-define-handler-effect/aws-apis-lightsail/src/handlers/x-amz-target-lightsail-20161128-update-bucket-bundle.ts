import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128UpdateBucketBundleHandler } from '../routes'

export const xAmzTargetLightsail20161128UpdateBucketBundleHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.UpdateBucketBundle',
  postXAmzTargetLightsail20161128UpdateBucketBundleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
