import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { UpdateExtensionBitsProductBodySchema } from '../components'

export const bitsHandler = new Hono()
  .get(
    '/bits/leaderboard',
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(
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
        period: Type.Optional(
          Type.Union([
            Type.Literal('day'),
            Type.Literal('week'),
            Type.Literal('month'),
            Type.Literal('year'),
            Type.Literal('all'),
          ]),
        ),
        started_at: Type.Optional(Type.String({ format: 'date-time' })),
        user_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bits/cheermotes',
    tbValidator('query', Type.Object({ broadcaster_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bits/custom_power_ups',
    tbValidator(
      'query',
      Type.Object({ broadcaster_id: Type.String(), id: Type.Optional(Type.Array(Type.String())) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bits/extensions',
    tbValidator(
      'query',
      Type.Object({
        should_include_all: Type.Optional(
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
  .put('/bits/extensions', tbValidator('json', UpdateExtensionBitsProductBodySchema), (c) => { throw new Error('Not implemented') })
