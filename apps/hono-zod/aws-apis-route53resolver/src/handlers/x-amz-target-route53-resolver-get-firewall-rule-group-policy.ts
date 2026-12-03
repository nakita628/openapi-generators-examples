import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GetFirewallRuleGroupPolicyRequestSchema } from '../components'

export const xAmzTargetRoute53ResolverGetFirewallRuleGroupPolicyHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Resolver.GetFirewallRuleGroupPolicy'),
    }),
  ),
  sValidator('json', GetFirewallRuleGroupPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
