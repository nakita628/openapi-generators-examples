import { t, type UnwrapSchema } from 'elysia'

export const CompaniesModel = {
  getAccountsForEnhancedBalanceSheetParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  getAccountsForEnhancedBalanceSheetQuery: t.Object({
    reportDate: t.String({ example: '29-09-2020' }),
    numberOfPeriods: t.Integer({ maximum: 9007199254740991 }),
  }),
  getEnhancedCashFlowTransactionsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  getEnhancedCashFlowTransactionsQuery: t.Object({
    page: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1, default: 1 }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, example: 100, default: 100 }),
    ),
    query: t.Optional(t.String()),
  }),
  getEnhancedInvoicesReportParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  getEnhancedInvoicesReportQuery: t.Object({
    page: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1, default: 1 }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, example: 100, default: 100 }),
    ),
    query: t.Optional(t.String()),
  }),
  getAccountsForEnhancedProfitAndLossParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  getAccountsForEnhancedProfitAndLossQuery: t.Object({
    reportDate: t.String({ example: '29-09-2020' }),
    numberOfPeriods: t.Integer({ maximum: 9007199254740991 }),
  }),
} as const

export type CompaniesModel = {
  [k in keyof typeof CompaniesModel]: UnwrapSchema<(typeof CompaniesModel)[k]>
}
