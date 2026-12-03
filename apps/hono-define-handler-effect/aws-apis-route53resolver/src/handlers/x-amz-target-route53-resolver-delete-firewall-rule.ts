import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverDeleteFirewallRuleHandler } from '../routes'

export const xAmzTargetRoute53ResolverDeleteFirewallRuleHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.DeleteFirewallRule',
  postXAmzTargetRoute53ResolverDeleteFirewallRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
