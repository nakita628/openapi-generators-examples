import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverListFirewallRuleGroupsHandler } from '../routes'

export const xAmzTargetRoute53ResolverListFirewallRuleGroupsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups',
  postXAmzTargetRoute53ResolverListFirewallRuleGroupsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
