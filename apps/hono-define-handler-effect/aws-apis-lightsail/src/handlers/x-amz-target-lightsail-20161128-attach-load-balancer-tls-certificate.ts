import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128AttachLoadBalancerTlsCertificateHandler } from '../routes'

export const xAmzTargetLightsail20161128AttachLoadBalancerTlsCertificateHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.AttachLoadBalancerTlsCertificate',
  postXAmzTargetLightsail20161128AttachLoadBalancerTlsCertificateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
