import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverGetFirewallRuleGroupHandler } from '../routes'

export const xAmzTargetRoute53ResolverGetFirewallRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup',
  postXAmzTargetRoute53ResolverGetFirewallRuleGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
