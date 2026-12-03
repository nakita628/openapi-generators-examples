import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DetachStaticIpHandler } from '../routes'

export const xAmzTargetLightsail20161128DetachStaticIpHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DetachStaticIp',
  postXAmzTargetLightsail20161128DetachStaticIpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
