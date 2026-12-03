import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateGameServerInputSchema } from '../components'

export const xAmzTargetGameLiftUpdateGameServerHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.UpdateGameServer',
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
      'x-amz-target': v.literal('GameLift.UpdateGameServer'),
    }),
  ),
  sValidator('json', UpdateGameServerInputSchema),
  (c) => { throw new Error('Not implemented') },
)
