import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverGetResolverRuleAssociationHandler } from '../routes'

export const xAmzTargetRoute53ResolverGetResolverRuleAssociationHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation',
  postXAmzTargetRoute53ResolverGetResolverRuleAssociationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
