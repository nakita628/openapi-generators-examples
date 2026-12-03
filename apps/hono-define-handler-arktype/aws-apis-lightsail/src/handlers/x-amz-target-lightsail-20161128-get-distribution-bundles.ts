import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetDistributionBundlesHandler } from '../routes'

export const xAmzTargetLightsail20161128GetDistributionBundlesHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetDistributionBundles',
  postXAmzTargetLightsail20161128GetDistributionBundlesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
