import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314ListNamespacesHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314ListNamespacesHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces',
  postXAmzTargetRoute53AutoNamingV20170314ListNamespacesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
