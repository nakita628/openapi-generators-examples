import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverUpdateFirewallRuleHandler } from '../routes'

export const xAmzTargetRoute53ResolverUpdateFirewallRuleHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.UpdateFirewallRule',
  postXAmzTargetRoute53ResolverUpdateFirewallRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
