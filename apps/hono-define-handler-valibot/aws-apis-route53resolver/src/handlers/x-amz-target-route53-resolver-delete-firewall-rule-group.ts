import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverDeleteFirewallRuleGroupHandler } from '../routes'

export const xAmzTargetRoute53ResolverDeleteFirewallRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup',
  postXAmzTargetRoute53ResolverDeleteFirewallRuleGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
