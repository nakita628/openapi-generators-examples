import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicyHandler } from '../routes'

export const xAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicyHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy',
  postXAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
