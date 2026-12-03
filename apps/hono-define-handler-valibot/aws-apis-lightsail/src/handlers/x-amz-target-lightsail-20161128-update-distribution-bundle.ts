import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128UpdateDistributionBundleHandler } from '../routes'

export const xAmzTargetLightsail20161128UpdateDistributionBundleHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.UpdateDistributionBundle',
  postXAmzTargetLightsail20161128UpdateDistributionBundleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
