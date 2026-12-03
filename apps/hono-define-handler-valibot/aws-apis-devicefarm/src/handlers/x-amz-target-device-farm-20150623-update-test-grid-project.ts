import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623UpdateTestGridProjectHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623UpdateTestGridProjectHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.UpdateTestGridProject',
  postXAmzTargetDeviceFarm20150623UpdateTestGridProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
