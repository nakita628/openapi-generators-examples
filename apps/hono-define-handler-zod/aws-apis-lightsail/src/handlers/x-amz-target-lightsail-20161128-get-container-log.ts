import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetContainerLogHandler } from '../routes'

export const xAmzTargetLightsail20161128GetContainerLogHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetContainerLog',
  postXAmzTargetLightsail20161128GetContainerLogHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
