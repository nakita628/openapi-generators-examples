import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetRegionsHandler } from '../routes'

export const xAmzTargetLightsail20161128GetRegionsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetRegions',
  postXAmzTargetLightsail20161128GetRegionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
