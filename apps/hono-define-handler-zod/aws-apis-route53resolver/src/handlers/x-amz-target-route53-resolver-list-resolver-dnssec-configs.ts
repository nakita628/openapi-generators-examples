import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverListResolverDnssecConfigsHandler } from '../routes'

export const xAmzTargetRoute53ResolverListResolverDnssecConfigsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs',
  postXAmzTargetRoute53ResolverListResolverDnssecConfigsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
