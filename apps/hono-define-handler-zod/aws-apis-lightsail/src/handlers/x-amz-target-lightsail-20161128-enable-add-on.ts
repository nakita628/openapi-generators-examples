import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128EnableAddOnHandler } from '../routes'

export const xAmzTargetLightsail20161128EnableAddOnHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.EnableAddOn',
  postXAmzTargetLightsail20161128EnableAddOnHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
