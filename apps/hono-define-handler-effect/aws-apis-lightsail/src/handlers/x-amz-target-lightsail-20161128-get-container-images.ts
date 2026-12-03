import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetContainerImagesHandler } from '../routes'

export const xAmzTargetLightsail20161128GetContainerImagesHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetContainerImages',
  postXAmzTargetLightsail20161128GetContainerImagesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
