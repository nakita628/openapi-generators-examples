import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128PeerVpcHandler } from '../routes'

export const xAmzTargetLightsail20161128PeerVpcHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.PeerVpc',
  postXAmzTargetLightsail20161128PeerVpcHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
