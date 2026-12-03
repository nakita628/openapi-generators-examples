import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetContainerServicesHandler } from '../routes'

export const xAmzTargetLightsail20161128GetContainerServicesHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetContainerServices',
  postXAmzTargetLightsail20161128GetContainerServicesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
