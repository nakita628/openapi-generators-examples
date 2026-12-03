import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverDeleteFirewallDomainListHandler } from '../routes'

export const xAmzTargetRoute53ResolverDeleteFirewallDomainListHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList',
  postXAmzTargetRoute53ResolverDeleteFirewallDomainListHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
