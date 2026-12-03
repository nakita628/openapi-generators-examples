import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverDeleteResolverQueryLogConfigHandler } from '../routes'

export const xAmzTargetRoute53ResolverDeleteResolverQueryLogConfigHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig',
  postXAmzTargetRoute53ResolverDeleteResolverQueryLogConfigHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
