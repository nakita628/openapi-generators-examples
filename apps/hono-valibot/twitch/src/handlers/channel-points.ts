import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateCustomRewardsBodySchema,
  UpdateCustomRewardBodySchema,
  UpdateRedemptionStatusBodySchema,
} from '../components'

export const channelPointsHandler = new Hono()
  .get(
    '/channel_points/custom_rewards',
    sValidator(
      'query',
      v.object({
        broadcaster_id: v.string(),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        only_manageable_rewards: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel_points/custom_rewards',
    sValidator('query', v.object({ broadcaster_id: v.string() })),
    sValidator('json', CreateCustomRewardsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channel_points/custom_rewards',
    sValidator('query', v.object({ broadcaster_id: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channel_points/custom_rewards',
    sValidator('query', v.object({ broadcaster_id: v.string(), id: v.string() })),
    sValidator('json', UpdateCustomRewardBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel_points/custom_rewards/redemptions',
    sValidator(
      'query',
      v.object({
        broadcaster_id: v.string(),
        reward_id: v.string(),
        status: v.optional(v.picklist(['CANCELED', 'FULFILLED', 'UNFULFILLED'])),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sort: v.optional(v.picklist(['OLDEST', 'NEWEST'])),
        after: v.optional(v.string()),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channel_points/custom_rewards/redemptions',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        broadcaster_id: v.string(),
        reward_id: v.string(),
      }),
    ),
    sValidator('json', UpdateRedemptionStatusBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
