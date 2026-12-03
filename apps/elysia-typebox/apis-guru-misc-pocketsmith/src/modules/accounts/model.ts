import { t, type UnwrapSchema } from 'elysia'
import { TransactionSchema } from '../../components/schemas'

export const AccountsModel = {
  getAccountsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  putAccountsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  putAccountsByIdBody: t.Object({
    currency_code: t.Optional(
      t.String({ example: 'NZD', description: 'A new currency code for the account.' }),
    ),
    is_net_worth: t.Optional(
      t.Boolean({ example: false, description: 'Whether the account is a net worth account.' }),
    ),
    title: t.Optional(
      t.String({ example: 'Savings', description: 'A new title for the account.' }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'bank',
          'credits',
          'cash',
          'loans',
          'mortgage',
          'stocks',
          'vehicle',
          'property',
          'insurance',
          'other_asset',
          'other_liability',
        ],
        { example: 'bank', description: 'The type of the account.', default: undefined },
      ),
    ),
  }),
  deleteAccountsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getAccountsByIdTransactionsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getAccountsByIdTransactionsQuery: t.Object({
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    updated_since: t.Optional(t.String()),
    uncategorised: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    type: t.Optional(t.UnionEnum(['debit', 'credit'], { default: undefined })),
    needs_review: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getAccountsByIdTransactionsResponse200: t.Array(TransactionSchema),
} as const

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}
