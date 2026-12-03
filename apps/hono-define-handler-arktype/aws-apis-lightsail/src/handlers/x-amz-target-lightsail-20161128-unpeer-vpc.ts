import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128UnpeerVpcHandler } from '../routes'

export const xAmzTargetLightsail20161128UnpeerVpcHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.UnpeerVpc',
  postXAmzTargetLightsail20161128UnpeerVpcHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
