import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverListFirewallDomainListsHandler } from '../routes'

export const xAmzTargetRoute53ResolverListFirewallDomainListsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.ListFirewallDomainLists',
  postXAmzTargetRoute53ResolverListFirewallDomainListsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
