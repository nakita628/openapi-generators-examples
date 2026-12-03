import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespaceHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace',
  postXAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespaceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
