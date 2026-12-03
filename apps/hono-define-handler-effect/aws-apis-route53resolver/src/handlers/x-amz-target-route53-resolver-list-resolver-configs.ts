import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverListResolverConfigsHandler } from '../routes'

export const xAmzTargetRoute53ResolverListResolverConfigsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.ListResolverConfigs',
  postXAmzTargetRoute53ResolverListResolverConfigsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
