import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetFirewallRuleGroupAssociationRequestSchema } from '../components'

export const xAmzTargetRoute53ResolverGetFirewallRuleGroupAssociationHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation',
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
      'x-amz-target': "'Route53Resolver.GetFirewallRuleGroupAssociation'",
    }),
  ),
  sValidator('json', GetFirewallRuleGroupAssociationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
