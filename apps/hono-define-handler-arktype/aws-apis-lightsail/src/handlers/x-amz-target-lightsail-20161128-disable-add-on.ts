import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DisableAddOnHandler } from '../routes'

export const xAmzTargetLightsail20161128DisableAddOnHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DisableAddOn',
  postXAmzTargetLightsail20161128DisableAddOnHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
