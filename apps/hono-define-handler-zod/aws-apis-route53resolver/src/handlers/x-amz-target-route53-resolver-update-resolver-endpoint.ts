import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverUpdateResolverEndpointHandler } from '../routes'

export const xAmzTargetRoute53ResolverUpdateResolverEndpointHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint',
  postXAmzTargetRoute53ResolverUpdateResolverEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
