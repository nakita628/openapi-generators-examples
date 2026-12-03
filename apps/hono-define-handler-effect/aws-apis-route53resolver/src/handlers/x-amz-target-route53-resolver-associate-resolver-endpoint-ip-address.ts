import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverAssociateResolverEndpointIpAddressHandler } from '../routes'

export const xAmzTargetRoute53ResolverAssociateResolverEndpointIpAddressHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress',
  postXAmzTargetRoute53ResolverAssociateResolverEndpointIpAddressHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
