import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverListResolverQueryLogConfigsHandler } from '../routes'

export const xAmzTargetRoute53ResolverListResolverQueryLogConfigsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs',
  postXAmzTargetRoute53ResolverListResolverQueryLogConfigsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
