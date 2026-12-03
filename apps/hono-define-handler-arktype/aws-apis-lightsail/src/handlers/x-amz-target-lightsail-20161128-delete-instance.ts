import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DeleteInstanceHandler } from '../routes'

export const xAmzTargetLightsail20161128DeleteInstanceHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DeleteInstance',
  postXAmzTargetLightsail20161128DeleteInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
