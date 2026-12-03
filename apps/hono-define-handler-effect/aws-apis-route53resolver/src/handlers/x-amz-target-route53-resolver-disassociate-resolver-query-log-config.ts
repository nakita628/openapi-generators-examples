import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverDisassociateResolverQueryLogConfigHandler } from '../routes'

export const xAmzTargetRoute53ResolverDisassociateResolverQueryLogConfigHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig',
  postXAmzTargetRoute53ResolverDisassociateResolverQueryLogConfigHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
