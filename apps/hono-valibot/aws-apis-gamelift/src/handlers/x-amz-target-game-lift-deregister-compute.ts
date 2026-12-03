import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DeregisterComputeInputSchema } from '../components'

export const xAmzTargetGameLiftDeregisterComputeHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeregisterCompute',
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
      'x-amz-target': v.literal('GameLift.DeregisterCompute'),
    }),
  ),
  sValidator('json', DeregisterComputeInputSchema),
  (c) => { throw new Error('Not implemented') },
)
