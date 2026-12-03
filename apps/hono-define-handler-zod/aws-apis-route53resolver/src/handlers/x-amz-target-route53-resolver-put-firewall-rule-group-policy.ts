import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverPutFirewallRuleGroupPolicyHandler } from '../routes'

export const xAmzTargetRoute53ResolverPutFirewallRuleGroupPolicyHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy',
  postXAmzTargetRoute53ResolverPutFirewallRuleGroupPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
