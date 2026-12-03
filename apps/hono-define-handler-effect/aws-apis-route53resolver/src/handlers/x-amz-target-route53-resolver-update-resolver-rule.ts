import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverUpdateResolverRuleHandler } from '../routes'

export const xAmzTargetRoute53ResolverUpdateResolverRuleHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.UpdateResolverRule',
  postXAmzTargetRoute53ResolverUpdateResolverRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
