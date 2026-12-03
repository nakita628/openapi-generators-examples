import { t, type UnwrapSchema } from 'elysia'

export const OrdersModel = {
  orders_listQuery: t.Object({
    account: t.Optional(t.String()),
    created_at__date: t.Optional(t.Date()),
    created_at__date_or_isnull: t.Optional(t.Date()),
    created_at__gt: t.Optional(t.String()),
    created_at__gt_or_isnull: t.Optional(t.String()),
    created_at__gte: t.Optional(t.String()),
    created_at__gte_or_isnull: t.Optional(t.String()),
    created_at__lt: t.Optional(t.String()),
    created_at__lt_or_isnull: t.Optional(t.String()),
    created_at__lte: t.Optional(t.String()),
    created_at__lte_or_isnull: t.Optional(t.String()),
    cursor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    external_id: t.Optional(t.String()),
    id: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    reference: t.Optional(t.String()),
    search: t.Optional(t.String()),
    updated_at__date: t.Optional(t.Date()),
    updated_at__date_or_isnull: t.Optional(t.Date()),
    updated_at__gt: t.Optional(t.String()),
    updated_at__gt_or_isnull: t.Optional(t.String()),
    updated_at__gte: t.Optional(t.String()),
    updated_at__gte_or_isnull: t.Optional(t.String()),
    updated_at__lt: t.Optional(t.String()),
    updated_at__lt_or_isnull: t.Optional(t.String()),
    updated_at__lte: t.Optional(t.String()),
    updated_at__lte_or_isnull: t.Optional(t.String()),
  }),
  orders_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  orders_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  orders_partial_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type OrdersModel = { [k in keyof typeof OrdersModel]: UnwrapSchema<(typeof OrdersModel)[k]> }
