import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddressHandler } from '../routes'

export const xAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddressHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress',
    postXAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddressHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
