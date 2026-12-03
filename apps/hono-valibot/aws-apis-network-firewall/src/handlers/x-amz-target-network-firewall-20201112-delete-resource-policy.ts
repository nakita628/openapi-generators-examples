import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DeleteResourcePolicyRequestSchema } from '../components'

export const xAmzTargetNetworkFirewall20201112DeleteResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy',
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
      'x-amz-target': v.literal('NetworkFirewall_20201112.DeleteResourcePolicy'),
    }),
  ),
  sValidator('json', DeleteResourcePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
