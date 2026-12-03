import { t, type UnwrapSchema } from 'elysia'
import { CategorisedAccountSchema } from '../../components/schemas'

export const DataModel = {
  getDataIntegrityDetailsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    dataType: t.UnionEnum(
      ['banking-accounts', 'banking-transactions', 'bankAccounts', 'accountTransactions'],
      { example: 'banking-accounts', default: undefined },
    ),
  }),
  getDataIntegrityDetailsQuery: t.Object({
    page: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1, default: 1 }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, example: 100, default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ example: '-modifiedDate' })),
  }),
  getDataIntegrityStatusParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    dataType: t.UnionEnum(
      ['banking-accounts', 'banking-transactions', 'bankAccounts', 'accountTransactions'],
      { example: 'banking-accounts', default: undefined },
    ),
  }),
  getDataIntegritySummariesParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    dataType: t.UnionEnum(
      ['banking-accounts', 'banking-transactions', 'bankAccounts', 'accountTransactions'],
      { example: 'banking-accounts', default: undefined },
    ),
  }),
  getDataIntegritySummariesQuery: t.Object({ query: t.Optional(t.String()) }),
  getExcelReportGenerationStatusParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  getExcelReportGenerationStatusQuery: t.Object({
    reportType: t.UnionEnum(['audit', 'enhancedFinancials'], { default: undefined }),
  }),
  generateExcelReportParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  generateExcelReportQuery: t.Object({
    reportType: t.UnionEnum(['audit', 'enhancedFinancials'], { default: undefined }),
  }),
  getExcelReportParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  getExcelReportQuery: t.Object({
    reportType: t.UnionEnum(['audit', 'enhancedFinancials'], { default: undefined }),
  }),
  downloadExcelReportParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  downloadExcelReportQuery: t.Object({
    reportType: t.UnionEnum(['audit', 'enhancedFinancials'], { default: undefined }),
  }),
  getAccountingMarketingMetricsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getAccountingMarketingMetricsQuery: t.Object({
    reportDate: t.String({ example: '29-09-2020' }),
    periodLength: t.Integer({ maximum: 9007199254740991 }),
    numberOfPeriods: t.Integer({ maximum: 9007199254740991 }),
    periodUnit: t.UnionEnum(['Day', 'Week', 'Month', 'Year'], { default: undefined }),
    includeDisplayNames: t.Optional(t.Boolean()),
    showInputValues: t.Optional(t.Boolean()),
  }),
  listAccountsCategoriesParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  listAccountsCategoriesQuery: t.Object({
    page: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1, default: 1 }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, example: 100, default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ example: '-modifiedDate' })),
  }),
  updateAccountsCategoriesParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  updateAccountsCategoriesResponse200: t.Array(CategorisedAccountSchema),
  getAccountCategoryParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
    accountId: t.String(),
  }),
  updateAccountCategoryParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
    accountId: t.String(),
  }),
  getCommerceCustomerRetentionMetricsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCommerceCustomerRetentionMetricsQuery: t.Object({
    reportDate: t.String({ example: '29-09-2020' }),
    periodLength: t.Integer({ maximum: 9007199254740991 }),
    numberOfPeriods: t.Integer({ maximum: 9007199254740991 }),
    periodUnit: t.UnionEnum(['Day', 'Week', 'Month', 'Year'], { default: undefined }),
    includeDisplayNames: t.Optional(t.Boolean()),
  }),
  getCommerceLifetimeValueMetricsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCommerceLifetimeValueMetricsQuery: t.Object({
    reportDate: t.String({ example: '29-09-2020' }),
    periodLength: t.Integer({ maximum: 9007199254740991 }),
    numberOfPeriods: t.Integer({ maximum: 9007199254740991 }),
    periodUnit: t.UnionEnum(['Day', 'Week', 'Month', 'Year'], { default: undefined }),
    includeDisplayNames: t.Optional(t.Boolean()),
  }),
  getCommerceOrdersMetricsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCommerceOrdersMetricsQuery: t.Object({
    reportDate: t.String({ example: '29-09-2020' }),
    periodLength: t.Integer({ maximum: 9007199254740991 }),
    numberOfPeriods: t.Integer({ maximum: 9007199254740991 }),
    periodUnit: t.UnionEnum(['Day', 'Week', 'Month', 'Year'], { default: undefined }),
    includeDisplayNames: t.Optional(t.Boolean()),
  }),
  getCommerceRefundsMetricsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCommerceRefundsMetricsQuery: t.Object({
    reportDate: t.String({ example: '29-09-2020' }),
    periodLength: t.Integer({ maximum: 9007199254740991 }),
    numberOfPeriods: t.Integer({ maximum: 9007199254740991 }),
    periodUnit: t.UnionEnum(['Day', 'Week', 'Month', 'Year'], { default: undefined }),
    includeDisplayNames: t.Optional(t.Boolean()),
  }),
  getCommerceRevenueMetricsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCommerceRevenueMetricsQuery: t.Object({
    reportDate: t.String({ example: '29-09-2020' }),
    periodLength: t.Integer({ maximum: 9007199254740991 }),
    numberOfPeriods: t.Integer({ maximum: 9007199254740991 }),
    periodUnit: t.UnionEnum(['Day', 'Week', 'Month', 'Year'], { default: undefined }),
    includeDisplayNames: t.Optional(t.Boolean()),
  }),
  getEnhancedBalanceSheetParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getEnhancedBalanceSheetQuery: t.Object({
    reportDate: t.String({ example: '29-09-2020' }),
    periodLength: t.Integer({ maximum: 9007199254740991 }),
    numberOfPeriods: t.Integer({ maximum: 9007199254740991 }),
    includeDisplayNames: t.Optional(t.Boolean()),
  }),
  getEnhancedProfitAndLossParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getEnhancedProfitAndLossQuery: t.Object({
    reportDate: t.String({ example: '29-09-2020' }),
    periodLength: t.Integer({ maximum: 9007199254740991 }),
    numberOfPeriods: t.Integer({ maximum: 9007199254740991 }),
    includeDisplayNames: t.Optional(t.Boolean()),
  }),
  getEnhancedFinancialMetricsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getEnhancedFinancialMetricsQuery: t.Object({
    reportDate: t.String({ example: '29-09-2020' }),
    periodLength: t.Integer({ maximum: 9007199254740991 }),
    numberOfPeriods: t.Integer({ maximum: 9007199254740991 }),
    showMetricInputs: t.Optional(t.Boolean()),
  }),
  getRecurringRevenueMetricsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  requestRecurringRevenueMetricsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
  }),
} as const

export type DataModel = { [k in keyof typeof DataModel]: UnwrapSchema<(typeof DataModel)[k]> }
