import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        broadcaster_id: z.string(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        only_manageable_rewards: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel_points/custom_rewards',
    sValidator('query', z.object({ broadcaster_id: z.string() })),
    sValidator('json', CreateCustomRewardsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channel_points/custom_rewards',
    sValidator('query', z.object({ broadcaster_id: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channel_points/custom_rewards',
    sValidator('query', z.object({ broadcaster_id: z.string(), id: z.string() })),
    sValidator('json', UpdateCustomRewardBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel_points/custom_rewards/redemptions',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        reward_id: z.string(),
        status: z.enum(['CANCELED', 'FULFILLED', 'UNFULFILLED']).exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z.enum(['OLDEST', 'NEWEST']).exactOptional(),
        after: z.string().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channel_points/custom_rewards/redemptions',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        broadcaster_id: z.string(),
        reward_id: z.string(),
      }),
    ),
    sValidator('json', UpdateRedemptionStatusBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
