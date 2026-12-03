import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListUploadsHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListUploadsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListUploads',
  postXAmzTargetDeviceFarm20150623ListUploadsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
