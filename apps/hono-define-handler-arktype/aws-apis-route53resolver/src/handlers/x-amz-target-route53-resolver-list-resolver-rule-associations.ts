import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverListResolverRuleAssociationsHandler } from '../routes'

export const xAmzTargetRoute53ResolverListResolverRuleAssociationsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations',
  postXAmzTargetRoute53ResolverListResolverRuleAssociationsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
