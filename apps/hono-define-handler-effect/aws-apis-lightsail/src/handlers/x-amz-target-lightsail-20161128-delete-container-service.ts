import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DeleteContainerServiceHandler } from '../routes'

export const xAmzTargetLightsail20161128DeleteContainerServiceHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DeleteContainerService',
  postXAmzTargetLightsail20161128DeleteContainerServiceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
