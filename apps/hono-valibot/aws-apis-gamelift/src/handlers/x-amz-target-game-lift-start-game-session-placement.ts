import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StartGameSessionPlacementInputSchema } from '../components'

export const xAmzTargetGameLiftStartGameSessionPlacementHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.StartGameSessionPlacement',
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
      'x-amz-target': v.literal('GameLift.StartGameSessionPlacement'),
    }),
  ),
  sValidator('json', StartGameSessionPlacementInputSchema),
  (c) => { throw new Error('Not implemented') },
)
