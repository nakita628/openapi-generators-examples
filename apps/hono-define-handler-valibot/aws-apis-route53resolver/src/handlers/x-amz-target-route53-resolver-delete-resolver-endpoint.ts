import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverDeleteResolverEndpointHandler } from '../routes'

export const xAmzTargetRoute53ResolverDeleteResolverEndpointHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint',
  postXAmzTargetRoute53ResolverDeleteResolverEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
