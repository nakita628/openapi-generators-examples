import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { JsonObjectSchema } from '../components'

export const queryHandler = new Hono().get(
  '/query',
  tbValidator(
    'query',
    Type.Object({
      term: Type.Optional(Type.String({ default: '' })),
      filters: Type.Optional(JsonObjectSchema),
      types: Type.Optional(Type.Array(Type.String())),
      pageCursor: Type.Optional(Type.String()),
      pageLimit: Type.Optional(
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
      unknown: Type.Optional(Type.Record(Type.String(), Type.Any())),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
