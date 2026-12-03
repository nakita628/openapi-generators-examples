import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128RegisterContainerImageHandler } from '../routes'

export const xAmzTargetLightsail20161128RegisterContainerImageHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.RegisterContainerImage',
  postXAmzTargetLightsail20161128RegisterContainerImageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
