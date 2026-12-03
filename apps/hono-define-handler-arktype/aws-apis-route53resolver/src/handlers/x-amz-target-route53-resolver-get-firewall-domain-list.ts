import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverGetFirewallDomainListHandler } from '../routes'

export const xAmzTargetRoute53ResolverGetFirewallDomainListHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetFirewallDomainList',
  postXAmzTargetRoute53ResolverGetFirewallDomainListHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
