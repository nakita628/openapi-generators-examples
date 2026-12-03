import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateDistributionHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateDistributionHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CreateDistribution',
  postXAmzTargetLightsail20161128CreateDistributionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
