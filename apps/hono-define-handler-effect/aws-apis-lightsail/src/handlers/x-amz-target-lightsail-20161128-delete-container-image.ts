import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DeleteContainerImageHandler } from '../routes'

export const xAmzTargetLightsail20161128DeleteContainerImageHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DeleteContainerImage',
  postXAmzTargetLightsail20161128DeleteContainerImageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
