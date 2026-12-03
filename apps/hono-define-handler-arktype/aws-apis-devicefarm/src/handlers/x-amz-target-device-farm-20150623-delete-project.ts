import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623DeleteProjectHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623DeleteProjectHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.DeleteProject',
  postXAmzTargetDeviceFarm20150623DeleteProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
