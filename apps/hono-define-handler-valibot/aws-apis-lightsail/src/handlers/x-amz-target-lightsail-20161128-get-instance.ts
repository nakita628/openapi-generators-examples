import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetInstanceHandler } from '../routes'

export const xAmzTargetLightsail20161128GetInstanceHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetInstance',
  postXAmzTargetLightsail20161128GetInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
