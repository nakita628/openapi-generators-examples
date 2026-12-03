import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const childrenHandler = new Hono().get(
  '/children/:sha1/:count/:cursor',
  tbValidator(
    'param',
    Type.Object({
      sha1: Type.String(),
      count: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      cursor: Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
