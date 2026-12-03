import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicyHandler } from '../routes'

export const xAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicyHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy',
  postXAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
