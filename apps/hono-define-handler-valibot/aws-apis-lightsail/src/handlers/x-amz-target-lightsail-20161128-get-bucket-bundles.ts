import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetBucketBundlesHandler } from '../routes'

export const xAmzTargetLightsail20161128GetBucketBundlesHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetBucketBundles',
  postXAmzTargetLightsail20161128GetBucketBundlesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
