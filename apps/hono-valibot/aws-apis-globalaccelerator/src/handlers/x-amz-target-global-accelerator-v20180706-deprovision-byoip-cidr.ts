import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DeprovisionByoipCidrRequestSchema } from '../components'

export const xAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidrHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr',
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
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.DeprovisionByoipCidr'),
    }),
  ),
  sValidator('json', DeprovisionByoipCidrRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
