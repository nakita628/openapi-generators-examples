import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623GetUploadHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623GetUploadHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetUpload',
  postXAmzTargetDeviceFarm20150623GetUploadHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
