import { t, type UnwrapSchema } from 'elysia'

export const PendingTransactionsModel = {
  list_pending_transactionsQuery: t.Object({
    cursor: t.Optional(t.String({ description: 'Return the page of entries after this one.' })),
    limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      }),
    ),
    account_id: t.Optional(
      t.String({
        description: 'Filter pending transactions to those belonging to the specified Account.',
      }),
    ),
    route_id: t.Optional(
      t.String({
        description: 'Filter pending transactions to those belonging to the specified Route.',
      }),
    ),
    source_id: t.Optional(
      t.String({
        description: 'Filter pending transactions to those caused by the specified source.',
      }),
    ),
    'status.in': t.Optional(
      t.Array(t.UnionEnum(['pending', 'complete'], { default: undefined }), {
        description:
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
      }),
    ),
  }),
  retrieve_a_pending_transactionParams: t.Object({
    pending_transaction_id: t.String({ description: 'The identifier of the Pending Transaction.' }),
  }),
} as const

export type PendingTransactionsModel = {
  [k in keyof typeof PendingTransactionsModel]: UnwrapSchema<(typeof PendingTransactionsModel)[k]>
}
