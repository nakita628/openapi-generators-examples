import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverListFirewallDomainsHandler } from '../routes'

export const xAmzTargetRoute53ResolverListFirewallDomainsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.ListFirewallDomains',
  postXAmzTargetRoute53ResolverListFirewallDomainsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
