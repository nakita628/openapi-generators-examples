import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverListFirewallRulesHandler } from '../routes'

export const xAmzTargetRoute53ResolverListFirewallRulesHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.ListFirewallRules',
  postXAmzTargetRoute53ResolverListFirewallRulesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
