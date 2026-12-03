import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverUpdateFirewallDomainsHandler } from '../routes'

export const xAmzTargetRoute53ResolverUpdateFirewallDomainsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.UpdateFirewallDomains',
  postXAmzTargetRoute53ResolverUpdateFirewallDomainsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
