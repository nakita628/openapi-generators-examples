import { t, type UnwrapSchema } from 'elysia'

export const TransactionsModel = {
  transactionsListQuery: t.Object({
    from: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    to: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    'page[limit]': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'page[cursor]': t.Optional(t.String()),
    sort: t.Optional(t.String()),
    'filter[transaction_id]': t.Optional(t.String()),
    'filter[src_ip]': t.Optional(t.String()),
    'filter[dst_ip]': t.Optional(t.String()),
    'filter[protocol]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'filter[method]': t.Optional(t.String()),
  }),
} as const

export type TransactionsModel = {
  [k in keyof typeof TransactionsModel]: UnwrapSchema<(typeof TransactionsModel)[k]>
}
