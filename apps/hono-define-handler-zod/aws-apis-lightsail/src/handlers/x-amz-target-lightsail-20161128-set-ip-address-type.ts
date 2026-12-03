import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128SetIpAddressTypeHandler } from '../routes'

export const xAmzTargetLightsail20161128SetIpAddressTypeHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.SetIpAddressType',
  postXAmzTargetLightsail20161128SetIpAddressTypeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
