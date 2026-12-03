import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateInstancesHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateInstancesHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CreateInstances',
  postXAmzTargetLightsail20161128CreateInstancesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
