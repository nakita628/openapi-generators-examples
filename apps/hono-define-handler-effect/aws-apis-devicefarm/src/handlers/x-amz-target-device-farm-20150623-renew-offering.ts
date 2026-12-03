import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623RenewOfferingHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623RenewOfferingHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.RenewOffering',
  postXAmzTargetDeviceFarm20150623RenewOfferingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
