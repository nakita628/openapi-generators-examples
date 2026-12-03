import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623GetSuiteHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623GetSuiteHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetSuite',
  postXAmzTargetDeviceFarm20150623GetSuiteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
