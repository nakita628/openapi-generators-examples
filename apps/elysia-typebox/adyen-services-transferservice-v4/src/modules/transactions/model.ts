import { t, type UnwrapSchema } from 'elysia'

export const TransactionsModel = {
  getTransactionsQuery: t.Object({
    balancePlatform: t.Optional(t.String()),
    paymentInstrumentId: t.Optional(t.String()),
    accountHolderId: t.Optional(t.String()),
    balanceAccountId: t.Optional(t.String()),
    cursor: t.Optional(t.String()),
    createdSince: t.Date(),
    createdUntil: t.Date(),
    sortOrder: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getTransactionsIdParams: t.Object({ id: t.String() }),
} as const

export type TransactionsModel = {
  [k in keyof typeof TransactionsModel]: UnwrapSchema<(typeof TransactionsModel)[k]>
}
