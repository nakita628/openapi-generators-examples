import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StartFleetActionsInputSchema } from '../components'

export const xAmzTargetGameLiftStartFleetActionsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.StartFleetActions',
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
      'x-amz-target': v.literal('GameLift.StartFleetActions'),
    }),
  ),
  sValidator('json', StartFleetActionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
