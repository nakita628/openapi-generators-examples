import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314CreateHttpNamespaceHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314CreateHttpNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace',
  postXAmzTargetRoute53AutoNamingV20170314CreateHttpNamespaceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
