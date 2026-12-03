import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623UpdateUploadHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623UpdateUploadHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.UpdateUpload',
  postXAmzTargetDeviceFarm20150623UpdateUploadHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
