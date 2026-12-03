import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListRunsHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListRunsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListRuns',
  postXAmzTargetDeviceFarm20150623ListRunsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
