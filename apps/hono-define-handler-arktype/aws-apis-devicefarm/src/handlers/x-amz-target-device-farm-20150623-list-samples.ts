import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListSamplesHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListSamplesHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListSamples',
  postXAmzTargetDeviceFarm20150623ListSamplesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
