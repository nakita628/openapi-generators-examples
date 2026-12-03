import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociationHandler } from '../routes'

export const xAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociationHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation',
  postXAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
