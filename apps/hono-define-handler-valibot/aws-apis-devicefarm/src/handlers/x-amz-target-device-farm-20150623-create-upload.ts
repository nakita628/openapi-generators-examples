import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623CreateUploadHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623CreateUploadHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.CreateUpload',
  postXAmzTargetDeviceFarm20150623CreateUploadHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
