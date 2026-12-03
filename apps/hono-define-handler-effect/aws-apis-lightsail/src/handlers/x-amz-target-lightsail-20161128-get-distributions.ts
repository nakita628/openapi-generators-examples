import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetDistributionsHandler } from '../routes'

export const xAmzTargetLightsail20161128GetDistributionsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetDistributions',
  postXAmzTargetLightsail20161128GetDistributionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
