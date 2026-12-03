import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623CreateTestGridUrlHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623CreateTestGridUrlHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.CreateTestGridUrl',
  postXAmzTargetDeviceFarm20150623CreateTestGridUrlHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
