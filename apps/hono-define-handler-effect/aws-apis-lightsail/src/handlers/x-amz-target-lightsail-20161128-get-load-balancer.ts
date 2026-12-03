import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetLoadBalancerHandler } from '../routes'

export const xAmzTargetLightsail20161128GetLoadBalancerHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetLoadBalancer',
  postXAmzTargetLightsail20161128GetLoadBalancerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
