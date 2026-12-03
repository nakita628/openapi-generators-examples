import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverCreateResolverQueryLogConfigHandler } from '../routes'

export const xAmzTargetRoute53ResolverCreateResolverQueryLogConfigHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig',
  postXAmzTargetRoute53ResolverCreateResolverQueryLogConfigHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
