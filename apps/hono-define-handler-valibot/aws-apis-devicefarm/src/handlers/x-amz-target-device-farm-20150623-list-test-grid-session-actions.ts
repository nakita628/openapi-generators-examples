import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListTestGridSessionActionsHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListTestGridSessionActionsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessionActions',
  postXAmzTargetDeviceFarm20150623ListTestGridSessionActionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
