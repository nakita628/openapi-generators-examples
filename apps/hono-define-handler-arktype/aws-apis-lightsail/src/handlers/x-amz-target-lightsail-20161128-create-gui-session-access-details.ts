import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateGUISessionAccessDetailsHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateGuiSessionAccessDetailsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CreateGUISessionAccessDetails',
  postXAmzTargetLightsail20161128CreateGUISessionAccessDetailsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
