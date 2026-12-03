import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverAssociateResolverRuleHandler } from '../routes'

export const xAmzTargetRoute53ResolverAssociateResolverRuleHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.AssociateResolverRule',
  postXAmzTargetRoute53ResolverAssociateResolverRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
