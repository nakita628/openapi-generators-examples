import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DeleteContactMethodHandler } from '../routes'

export const xAmzTargetLightsail20161128DeleteContactMethodHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DeleteContactMethod',
  postXAmzTargetLightsail20161128DeleteContactMethodHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
