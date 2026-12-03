import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const timestagsHandler = new Hono().get(
  '/timestags',
  tbValidator(
    'query',
    Type.Object({
      query: Type.String(),
      filter: Type.Optional(
        Type.Union([
          Type.Literal('Des'),
          Type.Literal('Geo'),
          Type.Literal('Org'),
          Type.Literal('Per'),
        ]),
      ),
      max: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
