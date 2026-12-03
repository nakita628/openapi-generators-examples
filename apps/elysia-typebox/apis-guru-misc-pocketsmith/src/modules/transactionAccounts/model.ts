import { t, type UnwrapSchema } from 'elysia'
import { TransactionSchema } from '../../components/schemas'

export const TransactionAccountsModel = {
  getTransaction_accountsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  putTransaction_accountsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  putTransaction_accountsByIdBody: t.Object({
    institution_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 42,
        description: 'The unique identifier of a new institution for the transaction account.',
      }),
    ),
    starting_balance: t.Optional(
      t.Number({
        example: 3547.45,
        description: 'The starting balance amount of the transaction account.',
      }),
    ),
    starting_balance_date: t.Optional(
      t.String({
        example: '2015-03-15',
        description: 'The starting balance date of the transaction account.',
      }),
    ),
  }),
  getTransaction_accountsByIdTransactionsParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getTransaction_accountsByIdTransactionsQuery: t.Object({
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    updated_since: t.Optional(t.String()),
    uncategorised: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    type: t.Optional(t.UnionEnum(['debit', 'credit'], { default: undefined })),
    needs_review: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getTransaction_accountsByIdTransactionsResponse200: t.Array(TransactionSchema),
  postTransaction_accountsByIdTransactionsParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  postTransaction_accountsByIdTransactionsBody: t.Object({
    amount: t.Number({
      example: 11.5,
      description:
        'The amount of the transaction. A positive amount is a credit, and a negative amount is a debit.',
    }),
    category_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 42,
        description: 'The unique identifier of a category for the transaction.',
      }),
    ),
    cheque_number: t.Optional(t.String({ description: 'A cheque number for the transaction.' })),
    date: t.String({
      example: '2018-02-27',
      description: 'The date when the transaction occurred.',
    }),
    is_transfer: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether the transaction should be indicated as a transfer.',
      }),
    ),
    labels: t.Optional(
      t.String({
        example: 'lunch,mexican',
        description: 'A set of comma-separated labels for the transaction.',
      }),
    ),
    memo: t.Optional(t.String({ description: 'A memo for the transaction.' })),
    needs_review: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether the transaction needs to be reviewed or not.',
      }),
    ),
    note: t.Optional(
      t.String({
        example: 'I really enjoyed the loaded corn chips',
        description: 'A note for the transaction.',
      }),
    ),
    payee: t.String({
      example: 'Tex Otago',
      description: 'The payee/merchant of the transaction.',
    }),
  }),
} as const

export type TransactionAccountsModel = {
  [k in keyof typeof TransactionAccountsModel]: UnwrapSchema<(typeof TransactionAccountsModel)[k]>
}
