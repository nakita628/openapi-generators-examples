import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DeleteLoadBalancerHandler } from '../routes'

export const xAmzTargetLightsail20161128DeleteLoadBalancerHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancer',
  postXAmzTargetLightsail20161128DeleteLoadBalancerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
