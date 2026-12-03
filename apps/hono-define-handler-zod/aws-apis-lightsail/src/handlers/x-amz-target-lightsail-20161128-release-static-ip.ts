import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128ReleaseStaticIpHandler } from '../routes'

export const xAmzTargetLightsail20161128ReleaseStaticIpHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.ReleaseStaticIp',
  postXAmzTargetLightsail20161128ReleaseStaticIpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
