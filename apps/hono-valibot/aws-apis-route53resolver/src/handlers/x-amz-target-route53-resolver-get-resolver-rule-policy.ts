import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GetResolverRulePolicyRequestSchema } from '../components'

export const xAmzTargetRoute53ResolverGetResolverRulePolicyHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetResolverRulePolicy',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53Resolver.GetResolverRulePolicy'),
    }),
  ),
  sValidator('json', GetResolverRulePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
