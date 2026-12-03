import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverListFirewallRuleGroupAssociationsHandler } from '../routes'

export const xAmzTargetRoute53ResolverListFirewallRuleGroupAssociationsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations',
  postXAmzTargetRoute53ResolverListFirewallRuleGroupAssociationsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
