import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateCustomRewardsBodySchema,
  UpdateCustomRewardBodySchema,
  UpdateRedemptionStatusBodySchema,
} from '../components'

export const channelPointsHandler = new Hono()
  .get(
    '/channel_points/custom_rewards',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        id: Type.Optional(Type.Array(Type.String())),
        only_manageable_rewards: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel_points/custom_rewards',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String() })),
    tbValidator('json', CreateCustomRewardsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channel_points/custom_rewards',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channel_points/custom_rewards',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String(), id: Type.String() })),
    tbValidator('json', UpdateCustomRewardBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel_points/custom_rewards/redemptions',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        reward_id: Type.String(),
        status: Type.Optional(
          Type.Union([
            Type.Literal('CANCELED'),
            Type.Literal('FULFILLED'),
            Type.Literal('UNFULFILLED'),
          ]),
        ),
        id: Type.Optional(Type.Array(Type.String())),
        sort: Type.Optional(Type.Union([Type.Literal('OLDEST'), Type.Literal('NEWEST')])),
        after: Type.Optional(Type.String()),
        first: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channel_points/custom_rewards/redemptions',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Array(Type.String()),
        broadcaster_id: Type.String(),
        reward_id: Type.String(),
      }),
    ),
    tbValidator('json', UpdateRedemptionStatusBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
