import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623CreateTestGridProjectHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623CreateTestGridProjectHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.CreateTestGridProject',
  postXAmzTargetDeviceFarm20150623CreateTestGridProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
