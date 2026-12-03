import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623StopRunHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623StopRunHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.StopRun',
  postXAmzTargetDeviceFarm20150623StopRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
