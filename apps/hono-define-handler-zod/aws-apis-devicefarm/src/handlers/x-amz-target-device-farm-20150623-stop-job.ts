import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623StopJobHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623StopJobHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.StopJob',
  postXAmzTargetDeviceFarm20150623StopJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
