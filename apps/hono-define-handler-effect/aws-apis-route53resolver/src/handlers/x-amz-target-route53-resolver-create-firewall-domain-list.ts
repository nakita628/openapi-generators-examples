import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverCreateFirewallDomainListHandler } from '../routes'

export const xAmzTargetRoute53ResolverCreateFirewallDomainListHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.CreateFirewallDomainList',
  postXAmzTargetRoute53ResolverCreateFirewallDomainListHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
