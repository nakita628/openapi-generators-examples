import { t, type UnwrapSchema } from 'elysia'

export const TransactionsModel = {
  getTransactionsQuery: t.Object({
    query: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    pageNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getTransactionsByTransactionIdParams: t.Object({ transactionId: t.String() }),
  postTransactionsByTransactionIdParams: t.Object({ transactionId: t.String() }),
  postTransactionsByTransactionIdQuery: t.Object({ customData: t.Optional(t.String()) }),
  deleteTransactionsByTransactionIdParams: t.Object({ transactionId: t.String() }),
} as const

export type TransactionsModel = {
  [k in keyof typeof TransactionsModel]: UnwrapSchema<(typeof TransactionsModel)[k]>
}
