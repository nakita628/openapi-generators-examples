import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DetachInstancesFromLoadBalancerHandler } from '../routes'

export const xAmzTargetLightsail20161128DetachInstancesFromLoadBalancerHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DetachInstancesFromLoadBalancer',
  postXAmzTargetLightsail20161128DetachInstancesFromLoadBalancerHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
