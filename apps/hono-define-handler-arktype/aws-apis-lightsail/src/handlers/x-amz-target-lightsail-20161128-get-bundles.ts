import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetBundlesHandler } from '../routes'

export const xAmzTargetLightsail20161128GetBundlesHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetBundles',
  postXAmzTargetLightsail20161128GetBundlesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
