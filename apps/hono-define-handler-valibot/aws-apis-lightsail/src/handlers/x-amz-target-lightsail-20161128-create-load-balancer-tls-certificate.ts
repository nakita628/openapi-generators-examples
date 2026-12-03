import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateLoadBalancerTlsCertificateHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateLoadBalancerTlsCertificateHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CreateLoadBalancerTlsCertificate',
  postXAmzTargetLightsail20161128CreateLoadBalancerTlsCertificateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
