import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623GetProjectHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623GetProjectHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetProject',
  postXAmzTargetDeviceFarm20150623GetProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
