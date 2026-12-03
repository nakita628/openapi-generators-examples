import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623PurchaseOfferingHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623PurchaseOfferingHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.PurchaseOffering',
  postXAmzTargetDeviceFarm20150623PurchaseOfferingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
