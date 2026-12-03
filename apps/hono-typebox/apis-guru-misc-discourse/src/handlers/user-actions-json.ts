import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const userActionsJsonHandler = new Hono().get(
  '/user_actions.json',
  tbValidator(
    'query',
    Type.Object({
      offset: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      username: Type.String(),
      filter: Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
