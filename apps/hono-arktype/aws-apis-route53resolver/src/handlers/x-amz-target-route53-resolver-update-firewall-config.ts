import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateFirewallConfigRequestSchema } from '../components'

export const xAmzTargetRoute53ResolverUpdateFirewallConfigHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.UpdateFirewallConfig',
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
      'x-amz-target': "'Route53Resolver.UpdateFirewallConfig'",
    }),
  ),
  sValidator('json', UpdateFirewallConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
