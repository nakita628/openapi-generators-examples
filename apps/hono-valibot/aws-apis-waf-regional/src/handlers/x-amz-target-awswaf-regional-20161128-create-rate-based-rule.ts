import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateRateBasedRuleRequestSchema } from '../components'

export const xAmzTargetAwswafRegional20161128CreateRateBasedRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateRateBasedRule',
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
      'x-amz-target': v.literal('AWSWAF_Regional_20161128.CreateRateBasedRule'),
    }),
  ),
  sValidator('json', CreateRateBasedRuleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
