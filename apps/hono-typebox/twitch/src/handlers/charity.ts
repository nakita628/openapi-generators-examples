import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const charityHandler = new Hono()
  .get(
    '/charity/campaigns',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/charity/donations',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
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
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
