import { t, type UnwrapSchema } from 'elysia'

export const AccountBalancesModel = {
  getAccountBalancesQuery: t.Object({
    accountingBasis: t.UnionEnum(['ACCRUAL', 'CASH'], { default: undefined }),
    date: t.Date(),
    comparisonPeriodCount: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100 })),
    comparisonPeriodSize: t.Optional(
      t.UnionEnum(['DAY', 'WEEK', 'MONTH', 'QUARTER', 'YEAR'], { default: undefined }),
    ),
    accountIds: t.Optional(t.Array(t.String({ format: 'uuid' }), { maxItems: 50 })),
    class: t.Optional(
      t.Array(
        t.UnionEnum(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'], { default: undefined }),
      ),
    ),
    type: t.Optional(t.Array(t.String())),
    systemAccountCodes: t.Optional(t.Array(t.String())),
    trackingItemIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    unassignedToTrackingCategoryIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  }),
  getAccountBalancesHeaders: t.Object({ 'xero-tenant-id': t.String({ format: 'uuid' }) }),
} as const

export type AccountBalancesModel = {
  [k in keyof typeof AccountBalancesModel]: UnwrapSchema<(typeof AccountBalancesModel)[k]>
}
