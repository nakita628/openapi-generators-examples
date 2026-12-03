import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { OrderExecuteInputSchema } from '../components'

export const ordersHandler = new Hono()
  .get(
    '/orders',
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
            Type.Union([Type.Literal('created'), Type.Literal('executed'), Type.Literal('failed')]),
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
        'execution_mode[]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('execute_in_lago'), Type.Literal('order_only')])),
        ),
        'customer_id[]': Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
          }),
        ),
        'number[]': Type.Optional(
          Type.Array(Type.String(), { examples: [['OR-2026-0001', 'OR-2026-0002']] }),
        ),
        'order_form_number[]': Type.Optional(
          Type.Array(Type.String(), { examples: [['OF-2026-0001']] }),
        ),
        'quote_number[]': Type.Optional(
          Type.Array(Type.String(), { examples: [['QT-2026-0001']] }),
        ),
        'owner_id[]': Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
          }),
        ),
        search_term: Type.Optional(Type.String({ examples: ['OR-2026'] })),
        executed_at_from: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2026-01-01T00:00:00Z'] }),
        ),
        executed_at_to: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2026-12-31T23:59:59Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:lago_id',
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
    '/orders/:lago_id/execute',
    tbValidator(
      'param',
      Type.Object({
        lago_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    tbValidator('json', OrderExecuteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
