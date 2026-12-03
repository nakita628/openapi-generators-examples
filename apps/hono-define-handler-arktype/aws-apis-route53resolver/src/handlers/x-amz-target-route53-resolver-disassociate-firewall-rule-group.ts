import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverDisassociateFirewallRuleGroupHandler } from '../routes'

export const xAmzTargetRoute53ResolverDisassociateFirewallRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup',
  postXAmzTargetRoute53ResolverDisassociateFirewallRuleGroupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
