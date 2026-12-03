import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListSuitesHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListSuitesHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListSuites',
  postXAmzTargetDeviceFarm20150623ListSuitesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
