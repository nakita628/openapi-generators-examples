import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623DeleteUploadHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623DeleteUploadHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.DeleteUpload',
  postXAmzTargetDeviceFarm20150623DeleteUploadHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
