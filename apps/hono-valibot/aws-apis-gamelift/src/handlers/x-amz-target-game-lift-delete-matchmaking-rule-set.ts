import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DeleteMatchmakingRuleSetInputSchema } from '../components'

export const xAmzTargetGameLiftDeleteMatchmakingRuleSetHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet',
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
      'x-amz-target': v.literal('GameLift.DeleteMatchmakingRuleSet'),
    }),
  ),
  sValidator('json', DeleteMatchmakingRuleSetInputSchema),
  (c) => { throw new Error('Not implemented') },
)
