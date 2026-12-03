import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListTestGridSessionsHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListTestGridSessionsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessions',
  postXAmzTargetDeviceFarm20150623ListTestGridSessionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
