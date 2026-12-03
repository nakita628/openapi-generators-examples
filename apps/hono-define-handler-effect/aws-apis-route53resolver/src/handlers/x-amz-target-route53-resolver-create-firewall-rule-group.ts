import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverCreateFirewallRuleGroupHandler } from '../routes'

export const xAmzTargetRoute53ResolverCreateFirewallRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup',
  postXAmzTargetRoute53ResolverCreateFirewallRuleGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
