import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        broadcaster_id: 'string',
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'only_manageable_rewards?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel_points/custom_rewards',
    sValidator('query', type({ broadcaster_id: 'string' })),
    sValidator('json', CreateCustomRewardsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channel_points/custom_rewards',
    sValidator('query', type({ broadcaster_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channel_points/custom_rewards',
    sValidator('query', type({ broadcaster_id: 'string', id: 'string' })),
    sValidator('json', UpdateCustomRewardBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel_points/custom_rewards/redemptions',
    sValidator(
      'query',
      type({
        broadcaster_id: 'string',
        reward_id: 'string',
        'status?': "'CANCELED' | 'FULFILLED' | 'UNFULFILLED'",
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': "'OLDEST' | 'NEWEST'",
        'after?': 'string',
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channel_points/custom_rewards/redemptions',
    sValidator(
      'query',
      type({
        id: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        broadcaster_id: 'string',
        reward_id: 'string',
      }),
    ),
    sValidator('json', UpdateRedemptionStatusBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
