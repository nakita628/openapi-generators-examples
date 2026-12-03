import { t, type UnwrapSchema } from 'elysia'

export const OrderFormsModel = {
  findAllOrderFormsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    'status[]': t.Optional(
      t.Array(t.UnionEnum(['generated', 'signed', 'expired', 'voided'], { default: undefined })),
    ),
    'customer_id[]': t.Optional(
      t.Array(t.String({ format: 'uuid' }), { example: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
    'number[]': t.Optional(t.Array(t.String(), { example: ['OF-2026-0001', 'OF-2026-0002'] })),
    'quote_number[]': t.Optional(t.Array(t.String(), { example: ['QT-2026-0001'] })),
    'owner_id[]': t.Optional(
      t.Array(t.String({ format: 'uuid' }), { example: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
    search_term: t.Optional(t.String({ example: 'OF-2026' })),
    created_at_from: t.Optional(t.Date({ example: '2026-01-01T00:00:00Z' })),
    created_at_to: t.Optional(t.Date({ example: '2026-12-31T23:59:59Z' })),
    expires_at_from: t.Optional(t.Date({ example: '2026-01-01T00:00:00Z' })),
    expires_at_to: t.Optional(t.Date({ example: '2026-12-31T23:59:59Z' })),
  }),
  findOrderFormParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  markOrderFormAsSignedParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  voidOrderFormParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
} as const

export type OrderFormsModel = {
  [k in keyof typeof OrderFormsModel]: UnwrapSchema<(typeof OrderFormsModel)[k]>
}
