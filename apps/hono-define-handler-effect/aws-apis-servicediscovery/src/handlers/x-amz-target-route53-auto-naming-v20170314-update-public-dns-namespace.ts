import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespaceHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace',
  postXAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespaceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
