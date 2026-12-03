import { t, type UnwrapSchema } from 'elysia'

export const OrdersModel = {
  findAllOrdersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    'status[]': t.Optional(
      t.Array(t.UnionEnum(['created', 'executed', 'failed'], { default: undefined })),
    ),
    'order_type[]': t.Optional(
      t.Array(
        t.UnionEnum(['subscription_creation', 'subscription_amendment', 'one_off'], {
          default: undefined,
        }),
      ),
    ),
    'execution_mode[]': t.Optional(
      t.Array(t.UnionEnum(['execute_in_lago', 'order_only'], { default: undefined })),
    ),
    'customer_id[]': t.Optional(
      t.Array(t.String({ format: 'uuid' }), { example: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
    'number[]': t.Optional(t.Array(t.String(), { example: ['OR-2026-0001', 'OR-2026-0002'] })),
    'order_form_number[]': t.Optional(t.Array(t.String(), { example: ['OF-2026-0001'] })),
    'quote_number[]': t.Optional(t.Array(t.String(), { example: ['QT-2026-0001'] })),
    'owner_id[]': t.Optional(
      t.Array(t.String({ format: 'uuid' }), { example: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
    search_term: t.Optional(t.String({ example: 'OR-2026' })),
    executed_at_from: t.Optional(t.Date({ example: '2026-01-01T00:00:00Z' })),
    executed_at_to: t.Optional(t.Date({ example: '2026-12-31T23:59:59Z' })),
  }),
  findOrderParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  executeOrderParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
} as const

export type OrdersModel = { [k in keyof typeof OrdersModel]: UnwrapSchema<(typeof OrdersModel)[k]> }
