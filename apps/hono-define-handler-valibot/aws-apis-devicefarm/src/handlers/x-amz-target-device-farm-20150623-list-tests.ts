import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListTestsHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListTestsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListTests',
  postXAmzTargetDeviceFarm20150623ListTestsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
