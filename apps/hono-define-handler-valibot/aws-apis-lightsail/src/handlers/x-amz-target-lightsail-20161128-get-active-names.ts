import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetActiveNamesHandler } from '../routes'

export const xAmzTargetLightsail20161128GetActiveNamesHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetActiveNames',
  postXAmzTargetLightsail20161128GetActiveNamesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
