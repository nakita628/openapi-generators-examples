import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateFirewallRuleGroupAssociationRequestSchema } from '../components'

export const xAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociationHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.UpdateFirewallRuleGroupAssociation'",
    }),
  ),
  sValidator('json', UpdateFirewallRuleGroupAssociationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
