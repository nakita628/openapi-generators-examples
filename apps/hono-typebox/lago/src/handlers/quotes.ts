import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const quotesHandler = new Hono()
  .get(
    '/quotes',
    tbValidator(
      'query',
      Type.Object({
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
        'status[]': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('draft'), Type.Literal('approved'), Type.Literal('voided')]),
          ),
        ),
        'order_type[]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('subscription_creation'),
              Type.Literal('subscription_amendment'),
              Type.Literal('one_off'),
            ]),
          ),
        ),
        'number[]': Type.Optional(
          Type.Array(Type.String({ pattern: '^QT-\\d{4}-\\d{4,}$' }), {
            examples: [['QT-2026-0001', 'QT-2026-0002']],
          }),
        ),
        'owner_id[]': Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
          }),
        ),
        'external_customer_id[]': Type.Optional(
          Type.Array(Type.String(), { examples: [['external_id_1234']] }),
        ),
        from_date: Type.Optional(Type.String({ format: 'date', examples: ['2026-01-01'] })),
        to_date: Type.Optional(Type.String({ format: 'date', examples: ['2026-12-31'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:lago_id',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:lago_id/versions',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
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
    (c) => { throw new Error('Not implemented') },
  )
