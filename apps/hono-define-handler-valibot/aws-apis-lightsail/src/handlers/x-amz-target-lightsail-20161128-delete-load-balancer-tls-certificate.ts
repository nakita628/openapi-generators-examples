import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DeleteLoadBalancerTlsCertificateHandler } from '../routes'

export const xAmzTargetLightsail20161128DeleteLoadBalancerTlsCertificateHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancerTlsCertificate',
  postXAmzTargetLightsail20161128DeleteLoadBalancerTlsCertificateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
