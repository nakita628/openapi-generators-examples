import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetLoadBalancerTlsPoliciesHandler } from '../routes'

export const xAmzTargetLightsail20161128GetLoadBalancerTlsPoliciesHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsPolicies',
  postXAmzTargetLightsail20161128GetLoadBalancerTlsPoliciesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
