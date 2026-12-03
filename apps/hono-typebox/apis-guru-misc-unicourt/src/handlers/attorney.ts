import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const attorneyHandler = new Hono()
  .get(
    '/attorney/:attorneyId',
    tbValidator(
      'param',
      Type.Object({ attorneyId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attorney/:attorneyId/associatedParties',
    tbValidator(
      'param',
      Type.Object({
        attorneyId: Type.String({ minLength: 18, maxLength: 18, examples: ['ATTYgu01be2e4de654'] }),
      }),
    ),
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
