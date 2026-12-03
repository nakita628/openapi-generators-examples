import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128UpdateLoadBalancerAttributeHandler } from '../routes'

export const xAmzTargetLightsail20161128UpdateLoadBalancerAttributeHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.UpdateLoadBalancerAttribute',
  postXAmzTargetLightsail20161128UpdateLoadBalancerAttributeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
