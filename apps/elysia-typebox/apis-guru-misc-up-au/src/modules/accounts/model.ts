import { t, type UnwrapSchema } from 'elysia'

export const AccountsModel = {
  getAccountsQuery: t.Object({
    'page[size]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'filter[accountType]': t.Optional(
      t.UnionEnum(['SAVER', 'TRANSACTIONAL'], {
        description:
          'Specifies the type of bank account. Currently returned values are `SAVER`\nand `TRANSACTIONAL`.\n',
        default: undefined,
      }),
    ),
    'filter[ownershipType]': t.Optional(
      t.UnionEnum(['INDIVIDUAL', 'JOINT'], {
        description:
          'Specifies the structure under which a bank account is owned. Currently\nreturned values are `INDIVIDUAL` and `JOINT`.\n',
        default: undefined,
      }),
    ),
  }),
  getAccountsByAccountIdTransactionsParams: t.Object({ accountId: t.String() }),
  getAccountsByAccountIdTransactionsQuery: t.Object({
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
  getAccountsByAccountIdParams: t.Object({ accountId: t.String() }),
} as const

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}
