import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128AllocateStaticIpHandler } from '../routes'

export const xAmzTargetLightsail20161128AllocateStaticIpHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.AllocateStaticIp',
  postXAmzTargetLightsail20161128AllocateStaticIpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
