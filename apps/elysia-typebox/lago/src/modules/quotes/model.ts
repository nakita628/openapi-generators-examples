import { t, type UnwrapSchema } from 'elysia'

export const QuotesModel = {
  findAllQuotesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    'status[]': t.Optional(
      t.Array(t.UnionEnum(['draft', 'approved', 'voided'], { default: undefined })),
    ),
    'order_type[]': t.Optional(
      t.Array(
        t.UnionEnum(['subscription_creation', 'subscription_amendment', 'one_off'], {
          default: undefined,
        }),
      ),
    ),
    'number[]': t.Optional(
      t.Array(t.String({ pattern: '^QT-\\d{4}-\\d{4,}$' }), {
        example: ['QT-2026-0001', 'QT-2026-0002'],
      }),
    ),
    'owner_id[]': t.Optional(
      t.Array(t.String({ format: 'uuid' }), { example: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
    'external_customer_id[]': t.Optional(t.Array(t.String(), { example: ['external_id_1234'] })),
    from_date: t.Optional(t.Date({ example: '2026-01-01' })),
    to_date: t.Optional(t.Date({ example: '2026-12-31' })),
  }),
  findQuoteParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  findAllQuoteVersionsParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  findAllQuoteVersionsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
  }),
} as const

export type QuotesModel = { [k in keyof typeof QuotesModel]: UnwrapSchema<(typeof QuotesModel)[k]> }
