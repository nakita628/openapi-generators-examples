import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623DeleteTestGridProjectHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623DeleteTestGridProjectHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.DeleteTestGridProject',
  postXAmzTargetDeviceFarm20150623DeleteTestGridProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
