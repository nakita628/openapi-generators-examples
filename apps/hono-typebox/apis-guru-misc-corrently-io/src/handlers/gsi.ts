import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const gsiHandler = new Hono()
  .get(
    '/gsi/bestHour',
    tbValidator(
      'query',
      Type.Object({
        zip: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        timeframe: Type.Optional(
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
        hours: Type.Optional(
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
  .get(
    '/gsi/dispatch',
    tbValidator(
      'query',
      Type.Object({ zip: Type.Optional(Type.String()), key: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gsi/marketdata',
    tbValidator('query', Type.Object({ zip: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gsi/prediction',
    tbValidator(
      'query',
      Type.Object({ zip: Type.Optional(Type.String()), key: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
