import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128UpdateContainerServiceHandler } from '../routes'

export const xAmzTargetLightsail20161128UpdateContainerServiceHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.UpdateContainerService',
  postXAmzTargetLightsail20161128UpdateContainerServiceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
