import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverListResolverEndpointsHandler } from '../routes'

export const xAmzTargetRoute53ResolverListResolverEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.ListResolverEndpoints',
  postXAmzTargetRoute53ResolverListResolverEndpointsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
