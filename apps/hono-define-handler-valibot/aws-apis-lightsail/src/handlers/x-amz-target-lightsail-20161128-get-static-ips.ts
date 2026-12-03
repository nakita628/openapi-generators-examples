import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetStaticIpsHandler } from '../routes'

export const xAmzTargetLightsail20161128GetStaticIpsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetStaticIps',
  postXAmzTargetLightsail20161128GetStaticIpsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
