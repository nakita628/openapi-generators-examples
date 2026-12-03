import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetInstanceStateHandler } from '../routes'

export const xAmzTargetLightsail20161128GetInstanceStateHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetInstanceState',
  postXAmzTargetLightsail20161128GetInstanceStateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
