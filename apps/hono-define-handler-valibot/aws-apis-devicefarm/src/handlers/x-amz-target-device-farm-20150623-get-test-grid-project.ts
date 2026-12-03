import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623GetTestGridProjectHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623GetTestGridProjectHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetTestGridProject',
  postXAmzTargetDeviceFarm20150623GetTestGridProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
