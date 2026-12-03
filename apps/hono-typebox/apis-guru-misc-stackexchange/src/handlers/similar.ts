import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const similarHandler = new Hono().get(
  '/similar',
  tbValidator(
    'query',
    Type.Object({
      tagged: Type.Optional(Type.String()),
      order: Type.Optional(Type.Union([Type.Literal('desc'), Type.Literal('asc')])),
      max: Type.Optional(Type.String()),
      min: Type.Optional(Type.String()),
      sort: Type.Optional(
        Type.Union([
          Type.Literal('activity'),
          Type.Literal('creation'),
          Type.Literal('votes'),
          Type.Literal('relevance'),
        ]),
      ),
      fromdate: Type.Optional(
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
      todate: Type.Optional(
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
      pagesize: Type.Optional(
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
      page: Type.Optional(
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
      filter: Type.Optional(Type.String()),
      callback: Type.Optional(Type.String()),
      site: Type.String(),
      nottagged: Type.Optional(Type.String()),
      title: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
