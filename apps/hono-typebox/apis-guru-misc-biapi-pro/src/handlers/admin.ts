import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const adminHandler = new Hono().post(
  '/admin/jwt',
  tbValidator(
    'form',
    Type.Object({
      duration: Type.Optional(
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
      scope: Type.Optional(
        Type.String({ description: 'scope requested for the token (default: config)' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
