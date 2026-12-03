import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const latestJsonHandler = new Hono().get(
  '/latest.json',
  tbValidator(
    'query',
    Type.Object({
      order: Type.Optional(Type.String()),
      ascending: Type.Optional(Type.String()),
      per_page: Type.Optional(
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
  tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
