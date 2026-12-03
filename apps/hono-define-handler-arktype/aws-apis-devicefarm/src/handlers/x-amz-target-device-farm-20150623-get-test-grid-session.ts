import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623GetTestGridSessionHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623GetTestGridSessionHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetTestGridSession',
  postXAmzTargetDeviceFarm20150623GetTestGridSessionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
