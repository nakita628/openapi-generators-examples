import { t, type UnwrapSchema } from 'elysia'

export const TransactionsModel = {
  getTransactionsQuery: t.Object({
    'page[size]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'filter[status]': t.Optional(
      t.UnionEnum(['HELD', 'SETTLED'], {
        description:
          'Specifies which stage of processing a transaction is currently at.\nCurrently returned values are `HELD` and `SETTLED`. When a transaction is\nheld, its account’s `availableBalance` is affected. When a transaction is\nsettled, its account’s `currentBalance` is affected.\n',
        default: undefined,
      }),
    ),
    'filter[since]': t.Optional(t.Date()),
    'filter[until]': t.Optional(t.Date()),
    'filter[category]': t.Optional(t.String()),
    'filter[tag]': t.Optional(t.String()),
  }),
  getTransactionsByTransactionIdParams: t.Object({ transactionId: t.String() }),
  patchTransactionsByTransactionIdRelationshipsCategoryParams: t.Object({
    transactionId: t.String(),
  }),
  postTransactionsByTransactionIdRelationshipsTagsParams: t.Object({ transactionId: t.String() }),
  deleteTransactionsByTransactionIdRelationshipsTagsParams: t.Object({ transactionId: t.String() }),
} as const

export type TransactionsModel = {
  [k in keyof typeof TransactionsModel]: UnwrapSchema<(typeof TransactionsModel)[k]>
}
