import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetInstancePortStatesHandler } from '../routes'

export const xAmzTargetLightsail20161128GetInstancePortStatesHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetInstancePortStates',
  postXAmzTargetLightsail20161128GetInstancePortStatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
