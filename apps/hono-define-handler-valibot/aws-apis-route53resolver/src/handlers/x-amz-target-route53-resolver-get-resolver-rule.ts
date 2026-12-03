import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverGetResolverRuleHandler } from '../routes'

export const xAmzTargetRoute53ResolverGetResolverRuleHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetResolverRule',
  postXAmzTargetRoute53ResolverGetResolverRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
