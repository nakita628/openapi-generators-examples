import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverGetFirewallRuleGroupAssociationHandler } from '../routes'

export const xAmzTargetRoute53ResolverGetFirewallRuleGroupAssociationHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation',
  postXAmzTargetRoute53ResolverGetFirewallRuleGroupAssociationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
