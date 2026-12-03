import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623GetOfferingStatusHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623GetOfferingStatusHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetOfferingStatus',
  postXAmzTargetDeviceFarm20150623GetOfferingStatusHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
