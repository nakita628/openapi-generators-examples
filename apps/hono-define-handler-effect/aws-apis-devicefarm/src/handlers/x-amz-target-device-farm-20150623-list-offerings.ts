import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListOfferingsHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListOfferingsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListOfferings',
  postXAmzTargetDeviceFarm20150623ListOfferingsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
