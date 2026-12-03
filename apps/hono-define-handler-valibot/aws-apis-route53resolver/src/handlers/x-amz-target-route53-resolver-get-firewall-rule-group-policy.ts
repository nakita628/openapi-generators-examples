import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverGetFirewallRuleGroupPolicyHandler } from '../routes'

export const xAmzTargetRoute53ResolverGetFirewallRuleGroupPolicyHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy',
  postXAmzTargetRoute53ResolverGetFirewallRuleGroupPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
