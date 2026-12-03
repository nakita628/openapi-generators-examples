import { t, type UnwrapSchema } from 'elysia'

export const FinancialstatementsModel = {
  getFinancialStatementBalanceSheetQuery: t.Object({ balanceDate: t.Optional(t.String()) }),
  getFinancialStatementBalanceSheetHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getFinancialStatementCashflowQuery: t.Object({
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
  }),
  getFinancialStatementCashflowHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getFinancialStatementProfitAndLossQuery: t.Object({
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
  }),
  getFinancialStatementProfitAndLossHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getFinancialStatementTrialBalanceQuery: t.Object({ endDate: t.Optional(t.String()) }),
  getFinancialStatementTrialBalanceHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getFinancialStatementContactsRevenueQuery: t.Object({
    contactIds: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        example: ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
      }),
    ),
    includeManualJournals: t.Optional(t.Boolean()),
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
  }),
  getFinancialStatementContactsRevenueHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getFinancialStatementContactsExpenseQuery: t.Object({
    contactIds: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        example: ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
      }),
    ),
    includeManualJournals: t.Optional(t.Boolean()),
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
  }),
  getFinancialStatementContactsExpenseHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type FinancialstatementsModel = {
  [k in keyof typeof FinancialstatementsModel]: UnwrapSchema<(typeof FinancialstatementsModel)[k]>
}
