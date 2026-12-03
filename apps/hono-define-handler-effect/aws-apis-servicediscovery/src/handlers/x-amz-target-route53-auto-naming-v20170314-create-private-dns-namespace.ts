import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespaceHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace',
  postXAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespaceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
