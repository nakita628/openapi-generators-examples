import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeResourcePolicyRequestSchema } from '../components'

export const xAmzTargetNetworkFirewall20201112DescribeResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy',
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
      'x-amz-target': v.literal('NetworkFirewall_20201112.DescribeResourcePolicy'),
    }),
  ),
  sValidator('json', DescribeResourcePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
