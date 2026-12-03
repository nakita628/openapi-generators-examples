import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128UpdateDistributionHandler } from '../routes'

export const xAmzTargetLightsail20161128UpdateDistributionHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.UpdateDistribution',
  postXAmzTargetLightsail20161128UpdateDistributionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
