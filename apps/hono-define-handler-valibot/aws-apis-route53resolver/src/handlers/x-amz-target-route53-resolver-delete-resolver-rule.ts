import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverDeleteResolverRuleHandler } from '../routes'

export const xAmzTargetRoute53ResolverDeleteResolverRuleHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.DeleteResolverRule',
  postXAmzTargetRoute53ResolverDeleteResolverRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
