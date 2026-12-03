import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreatePatchBaselineRequestSchema } from '../components'

export const xAmzTargetAmazonSsmCreatePatchBaselineHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CreatePatchBaseline',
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
      'x-amz-target': v.literal('AmazonSSM.CreatePatchBaseline'),
    }),
  ),
  sValidator('json', CreatePatchBaselineRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
