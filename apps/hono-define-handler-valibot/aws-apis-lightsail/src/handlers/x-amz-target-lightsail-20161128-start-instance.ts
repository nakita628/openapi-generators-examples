import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128StartInstanceHandler } from '../routes'

export const xAmzTargetLightsail20161128StartInstanceHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.StartInstance',
  postXAmzTargetLightsail20161128StartInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
