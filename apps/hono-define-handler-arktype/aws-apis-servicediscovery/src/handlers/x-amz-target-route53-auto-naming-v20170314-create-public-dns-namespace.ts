import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespaceHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace',
  postXAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespaceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
