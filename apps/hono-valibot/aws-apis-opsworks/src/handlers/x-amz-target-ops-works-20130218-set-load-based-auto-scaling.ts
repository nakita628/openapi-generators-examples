import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SetLoadBasedAutoScalingRequestSchema } from '../components'

export const xAmzTargetOpsWorks20130218SetLoadBasedAutoScalingHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.SetLoadBasedAutoScaling',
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
      'x-amz-target': v.literal('OpsWorks_20130218.SetLoadBasedAutoScaling'),
    }),
  ),
  sValidator('json', SetLoadBasedAutoScalingRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
