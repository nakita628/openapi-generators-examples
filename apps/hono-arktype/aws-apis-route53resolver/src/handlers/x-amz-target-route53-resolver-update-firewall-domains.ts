import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateFirewallDomainsRequestSchema } from '../components'

export const xAmzTargetRoute53ResolverUpdateFirewallDomainsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.UpdateFirewallDomains',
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
      'x-amz-target': "'Route53Resolver.UpdateFirewallDomains'",
    }),
  ),
  sValidator('json', UpdateFirewallDomainsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
