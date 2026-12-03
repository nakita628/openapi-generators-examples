import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverCreateResolverRuleHandler } from '../routes'

export const xAmzTargetRoute53ResolverCreateResolverRuleHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.CreateResolverRule',
  postXAmzTargetRoute53ResolverCreateResolverRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
