import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const routingNumbersHandler = new Hono().get(
  '/routing_numbers',
  tbValidator(
    'query',
    Type.Object({
      cursor: Type.Optional(
        Type.String({ description: 'Return the page of entries after this one.' }),
      ),
      limit: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 0,
            () => 'must be >= 0',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      routing_number: Type.String({
        minLength: 9,
        maxLength: 9,
        description: 'Filter financial institutions by routing number.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
