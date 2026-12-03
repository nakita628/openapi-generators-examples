import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListTestGridProjectsHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListTestGridProjectsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridProjects',
  postXAmzTargetDeviceFarm20150623ListTestGridProjectsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
