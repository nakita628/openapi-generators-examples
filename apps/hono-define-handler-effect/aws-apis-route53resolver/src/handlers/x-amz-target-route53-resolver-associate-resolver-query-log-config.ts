import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverAssociateResolverQueryLogConfigHandler } from '../routes'

export const xAmzTargetRoute53ResolverAssociateResolverQueryLogConfigHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig',
  postXAmzTargetRoute53ResolverAssociateResolverQueryLogConfigHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
