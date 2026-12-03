import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverGetResolverConfigHandler } from '../routes'

export const xAmzTargetRoute53ResolverGetResolverConfigHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetResolverConfig',
  postXAmzTargetRoute53ResolverGetResolverConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
