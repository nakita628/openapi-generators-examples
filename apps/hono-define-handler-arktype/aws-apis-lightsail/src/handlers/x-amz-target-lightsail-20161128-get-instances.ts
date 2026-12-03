import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetInstancesHandler } from '../routes'

export const xAmzTargetLightsail20161128GetInstancesHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetInstances',
  postXAmzTargetLightsail20161128GetInstancesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
