import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const recordsHandler = new Hono()
  .get(
    '/records/:record_id.:format',
    tbValidator(
      'param',
      Type.Object({
        record_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        format: Type.Union([Type.Literal('json'), Type.Literal('xml')]),
      }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'authentication-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/records/:record_id/more_like_this.:format',
    tbValidator(
      'param',
      Type.Object({
        record_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        format: Type.Union([Type.Literal('json'), Type.Literal('xml')]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        mlt_fields: Type.Optional(Type.String()),
        filtering: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'authentication-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
