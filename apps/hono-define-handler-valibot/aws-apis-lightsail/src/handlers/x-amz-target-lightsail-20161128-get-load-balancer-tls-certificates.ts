import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetLoadBalancerTlsCertificatesHandler } from '../routes'

export const xAmzTargetLightsail20161128GetLoadBalancerTlsCertificatesHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsCertificates',
  postXAmzTargetLightsail20161128GetLoadBalancerTlsCertificatesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
