import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128AttachStaticIpHandler } from '../routes'

export const xAmzTargetLightsail20161128AttachStaticIpHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.AttachStaticIp',
  postXAmzTargetLightsail20161128AttachStaticIpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
