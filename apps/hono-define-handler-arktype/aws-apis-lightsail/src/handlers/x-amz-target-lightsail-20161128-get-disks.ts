import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetDisksHandler } from '../routes'

export const xAmzTargetLightsail20161128GetDisksHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetDisks',
  postXAmzTargetLightsail20161128GetDisksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
