import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListOfferingPromotionsHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListOfferingPromotionsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListOfferingPromotions',
  postXAmzTargetDeviceFarm20150623ListOfferingPromotionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
