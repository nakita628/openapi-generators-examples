import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623UpdateProjectHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623UpdateProjectHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.UpdateProject',
  postXAmzTargetDeviceFarm20150623UpdateProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
