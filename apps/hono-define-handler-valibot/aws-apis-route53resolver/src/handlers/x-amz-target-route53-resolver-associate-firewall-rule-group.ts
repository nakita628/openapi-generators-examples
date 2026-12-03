import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverAssociateFirewallRuleGroupHandler } from '../routes'

export const xAmzTargetRoute53ResolverAssociateFirewallRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup',
  postXAmzTargetRoute53ResolverAssociateFirewallRuleGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
