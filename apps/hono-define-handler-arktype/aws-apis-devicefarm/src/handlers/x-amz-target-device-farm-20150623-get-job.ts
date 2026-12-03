import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623GetJobHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623GetJobHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetJob',
  postXAmzTargetDeviceFarm20150623GetJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
