import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetStaticIpHandler } from '../routes'

export const xAmzTargetLightsail20161128GetStaticIpHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetStaticIp',
  postXAmzTargetLightsail20161128GetStaticIpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
