import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { OrderFormMarkAsSignedInputSchema } from '../components'

export const orderFormsHandler = new Hono()
  .get(
    '/order_forms',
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
            Type.Union([
              Type.Literal('generated'),
              Type.Literal('signed'),
              Type.Literal('expired'),
              Type.Literal('voided'),
            ]),
          ),
        ),
        'customer_id[]': Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
          }),
        ),
        'number[]': Type.Optional(
          Type.Array(Type.String(), { examples: [['OF-2026-0001', 'OF-2026-0002']] }),
        ),
        'quote_number[]': Type.Optional(
          Type.Array(Type.String(), { examples: [['QT-2026-0001']] }),
        ),
        'owner_id[]': Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
          }),
        ),
        search_term: Type.Optional(Type.String({ examples: ['OF-2026'] })),
        created_at_from: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2026-01-01T00:00:00Z'] }),
        ),
        created_at_to: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2026-12-31T23:59:59Z'] }),
        ),
        expires_at_from: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2026-01-01T00:00:00Z'] }),
        ),
        expires_at_to: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2026-12-31T23:59:59Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order_forms/:lago_id',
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
  .post(
    '/order_forms/:lago_id/mark_as_signed',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    tbValidator('json', OrderFormMarkAsSignedInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_forms/:lago_id/void',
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
