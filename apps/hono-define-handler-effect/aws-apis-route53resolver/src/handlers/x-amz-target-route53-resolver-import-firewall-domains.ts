import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverImportFirewallDomainsHandler } from '../routes'

export const xAmzTargetRoute53ResolverImportFirewallDomainsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.ImportFirewallDomains',
  postXAmzTargetRoute53ResolverImportFirewallDomainsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
