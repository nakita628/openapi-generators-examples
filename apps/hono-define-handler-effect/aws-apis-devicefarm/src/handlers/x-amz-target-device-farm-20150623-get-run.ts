import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623GetRunHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623GetRunHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetRun',
  postXAmzTargetDeviceFarm20150623GetRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
