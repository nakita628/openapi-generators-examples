import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128StopGUISessionHandler } from '../routes'

export const xAmzTargetLightsail20161128StopGuiSessionHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.StopGUISession',
  postXAmzTargetLightsail20161128StopGUISessionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
