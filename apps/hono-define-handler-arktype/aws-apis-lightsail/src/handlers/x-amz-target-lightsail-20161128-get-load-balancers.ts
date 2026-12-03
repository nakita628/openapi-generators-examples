import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetLoadBalancersHandler } from '../routes'

export const xAmzTargetLightsail20161128GetLoadBalancersHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetLoadBalancers',
  postXAmzTargetLightsail20161128GetLoadBalancersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
