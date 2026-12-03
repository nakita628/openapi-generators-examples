import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespaceHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace',
  postXAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespaceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
