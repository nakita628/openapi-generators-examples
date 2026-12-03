import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverListResolverRulesHandler } from '../routes'

export const xAmzTargetRoute53ResolverListResolverRulesHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.ListResolverRules',
  postXAmzTargetRoute53ResolverListResolverRulesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
