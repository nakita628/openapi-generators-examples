import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateLoadBalancerHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateLoadBalancerHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CreateLoadBalancer',
  postXAmzTargetLightsail20161128CreateLoadBalancerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
