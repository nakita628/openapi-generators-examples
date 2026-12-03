import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128StartGUISessionHandler } from '../routes'

export const xAmzTargetLightsail20161128StartGuiSessionHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.StartGUISession',
  postXAmzTargetLightsail20161128StartGUISessionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
