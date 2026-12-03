import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623DeleteRunHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623DeleteRunHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.DeleteRun',
  postXAmzTargetDeviceFarm20150623DeleteRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
