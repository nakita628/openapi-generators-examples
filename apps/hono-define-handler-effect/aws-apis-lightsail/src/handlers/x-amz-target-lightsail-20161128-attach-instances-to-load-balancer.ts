import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128AttachInstancesToLoadBalancerHandler } from '../routes'

export const xAmzTargetLightsail20161128AttachInstancesToLoadBalancerHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.AttachInstancesToLoadBalancer',
  postXAmzTargetLightsail20161128AttachInstancesToLoadBalancerHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
