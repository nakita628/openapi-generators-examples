import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverCreateResolverEndpointHandler } from '../routes'

export const xAmzTargetRoute53ResolverCreateResolverEndpointHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.CreateResolverEndpoint',
  postXAmzTargetRoute53ResolverCreateResolverEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
