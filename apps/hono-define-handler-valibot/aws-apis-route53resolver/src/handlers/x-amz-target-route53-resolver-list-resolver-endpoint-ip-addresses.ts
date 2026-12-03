import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverListResolverEndpointIpAddressesHandler } from '../routes'

export const xAmzTargetRoute53ResolverListResolverEndpointIpAddressesHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses',
  postXAmzTargetRoute53ResolverListResolverEndpointIpAddressesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
