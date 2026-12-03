import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const partyHandler = new Hono()
  .get(
    '/party/:partyId',
    tbValidator('param', Type.Object({ partyId: Type.String({ minLength: 18, maxLength: 18 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/party/:partyId/associatedAttorneys',
    tbValidator('param', Type.Object({ partyId: Type.String({ minLength: 18, maxLength: 18 }) })),
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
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
