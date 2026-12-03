import { t, type UnwrapSchema } from 'elysia'

export const AccountTransactionsModel = {
  getAccountTransactionsQuery: t.Object({
    accountingBasis: t.Optional(t.UnionEnum(['ACCRUAL', 'CASH'], { default: undefined })),
    startDate: t.Optional(t.Date()),
    endDate: t.Optional(t.Date()),
    accountIds: t.Optional(t.Array(t.String({ format: 'uuid' }), { minItems: 1, maxItems: 20 })),
    class: t.Optional(
      t.Array(
        t.UnionEnum(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'], { default: undefined }),
      ),
    ),
    type: t.Optional(t.Array(t.String())),
    systemAccountCodes: t.Optional(t.Array(t.String())),
    include: t.Optional(t.Array(t.Literal('trackingCategories'))),
    maxJournalNumber: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
    ),
    token: t.Optional(t.String()),
  }),
  getAccountTransactionsHeaders: t.Object({ 'xero-tenant-id': t.String({ format: 'uuid' }) }),
} as const

export type AccountTransactionsModel = {
  [k in keyof typeof AccountTransactionsModel]: UnwrapSchema<(typeof AccountTransactionsModel)[k]>
}
