import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListProjectsHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListProjectsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListProjects',
  postXAmzTargetDeviceFarm20150623ListProjectsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
