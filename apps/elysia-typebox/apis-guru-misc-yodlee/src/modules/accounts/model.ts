import { t, type UnwrapSchema } from 'elysia'

export const AccountsModel = {
  getAllAccountsQuery: t.Object({
    accountId: t.Optional(t.String()),
    container: t.Optional(t.String()),
    include: t.Optional(t.String()),
    providerAccountId: t.Optional(t.String()),
    requestId: t.Optional(t.String()),
    status: t.Optional(t.String()),
  }),
  getHistoricalBalancesQuery: t.Object({
    accountId: t.Optional(t.String()),
    fromDate: t.Optional(t.String()),
    includeCF: t.Optional(t.Boolean()),
    interval: t.Optional(t.String()),
    skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    toDate: t.Optional(t.String()),
    top: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getAccountParams: t.Object({
    accountId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAccountQuery: t.Object({ include: t.Optional(t.String()) }),
  updateAccountParams: t.Object({
    accountId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteAccountParams: t.Object({
    accountId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}
