import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverGetResolverQueryLogConfigHandler } from '../routes'

export const xAmzTargetRoute53ResolverGetResolverQueryLogConfigHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig',
  postXAmzTargetRoute53ResolverGetResolverQueryLogConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
