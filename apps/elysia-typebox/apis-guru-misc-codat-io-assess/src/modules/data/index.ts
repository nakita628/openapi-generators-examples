import { Elysia, t } from 'elysia'
import {
  AccountCategorySchema,
  CategoriesSchema,
  CategorisedAccountSchema,
  CategorisedAccountsSchema,
  ConfirmCategoriesSchema,
  ConfirmCategorySchema,
  CurrencySchema,
  DataIntegrityDetailsSchema,
  DataIntegrityStatusSchema,
  DataIntegritySummarySchema,
  DetailsSchema,
  ExcelStatusSchema,
  FinancialMetricsSchema,
  HalRefSchema,
  LinksSchema,
  PagingInfoSchema,
  ReportSchema,
  StatusSchema,
  SummariesSchema,
} from '../../components/schemas'
import { DataModel } from './model'

export const data = new Elysia()
  .model({
    AccountCategory: AccountCategorySchema,
    Categories: CategoriesSchema,
    CategorisedAccount: CategorisedAccountSchema,
    CategorisedAccounts: CategorisedAccountsSchema,
    ConfirmCategories: ConfirmCategoriesSchema,
    ConfirmCategory: ConfirmCategorySchema,
    Currency: CurrencySchema,
    DataIntegrityDetails: DataIntegrityDetailsSchema,
    DataIntegrityStatus: DataIntegrityStatusSchema,
    DataIntegritySummary: DataIntegritySummarySchema,
    Details: DetailsSchema,
    ExcelStatus: ExcelStatusSchema,
    FinancialMetrics: FinancialMetricsSchema,
    HalRef: HalRefSchema,
    Links: LinksSchema,
    PagingInfo: PagingInfoSchema,
    Report: ReportSchema,
    Status: StatusSchema,
    Summaries: SummariesSchema,
  })
  .get('/data/assess/accounts/categories', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Categories' },
    detail: {
      tags: ['Categories'],
      summary: 'List account categories',
      description: "Lists available account categories Codat's categorisation engine can provide. ",
      operationId: 'list-available-account-categories',
    },
  })
  .get(
    '/data/companies/:companyId/assess/dataTypes/:dataType/dataIntegrity/details',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DataModel.getDataIntegrityDetailsParams,
      query: DataModel.getDataIntegrityDetailsQuery,
      response: { 200: 'Details' },
      detail: {
        tags: ['Data integrity'],
        summary: 'Lists data integrity details for date type',
        description:
          'Gets record-by-record match results for a given company and datatype, optionally restricted by a Codat query string.',
        operationId: 'get-data-integrity-details',
      },
    },
  )
  .get(
    '/data/companies/:companyId/assess/dataTypes/:dataType/dataIntegrity/status',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: DataModel.getDataIntegrityStatusParams,
      response: { 200: 'Status' },
      detail: {
        tags: ['Data integrity'],
        summary: 'Get data integrity status',
        description: 'Gets match status for a given company and datatype.',
        operationId: 'get-data-integrity-status',
      },
    },
  )
  .get(
    '/data/companies/:companyId/assess/dataTypes/:dataType/dataIntegrity/summaries',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DataModel.getDataIntegritySummariesParams,
      query: DataModel.getDataIntegritySummariesQuery,
      response: { 200: 'Summaries' },
      detail: {
        tags: ['Data integrity'],
        summary: 'Get data integrity summary',
        description:
          'Gets match summary for a given company and datatype, optionally restricted by a Codat query string.',
        operationId: 'get-data-integrity-summaries',
      },
    },
  )
  .get('/data/companies/:companyId/assess/excel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DataModel.getExcelReportGenerationStatusParams,
    query: DataModel.getExcelReportGenerationStatusQuery,
    response: { 200: 'ExcelStatus' },
    detail: {
      tags: ['Excel reports'],
      summary: 'Get status of Excel report',
      description: 'Returns the status of the latest report requested.',
      operationId: 'get-excel-report-generation-status',
    },
  })
  .post('/data/companies/:companyId/assess/excel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DataModel.generateExcelReportParams,
    query: DataModel.generateExcelReportQuery,
    response: { 200: 'ExcelStatus' },
    detail: {
      tags: ['Excel reports'],
      summary: 'Generate an Excel report',
      description: 'Generate an Excel report which can subsequently be downloaded.',
      operationId: 'generate-excel-report',
    },
  })
  .get('/data/companies/:companyId/assess/excel/download', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DataModel.getExcelReportParams,
    query: DataModel.getExcelReportQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Excel reports'],
      summary: 'Download generated excel report',
      description: 'Download the previously generated Excel report to a local drive.',
      operationId: 'get-excel-report',
    },
  })
  .post('/data/companies/:companyId/assess/excel/download', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DataModel.downloadExcelReportParams,
    query: DataModel.downloadExcelReportQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Excel reports'],
      summary: 'Download generated excel report',
      description: 'Download the previously generated Excel report to a local drive.',
      operationId: 'download-excel-report',
    },
  })
  .get(
    '/data/companies/:companyId/connections/:connectionId/assess/accountingMetrics/marketing',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DataModel.getAccountingMarketingMetricsParams,
      query: DataModel.getAccountingMarketingMetricsQuery,
      response: { 200: 'Report' },
      detail: {
        tags: ['Excel reports'],
        summary: 'Get the marketing metrics from an accounting source for a given company.',
        description: 'Request an Excel report for download.',
        operationId: 'get-accounting-marketing-metrics',
      },
    },
  )
  .get(
    '/data/companies/:companyId/connections/:connectionId/assess/accounts/categories',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DataModel.listAccountsCategoriesParams,
      query: DataModel.listAccountsCategoriesQuery,
      response: { 200: 'CategorisedAccounts' },
      detail: {
        tags: ['Categories'],
        summary: 'List suggested and confirmed account categories',
        description:
          'Lists suggested and confirmed chart of account categories for the given company and data connection.',
        operationId: 'list-accounts-categories',
      },
    },
  )
  .patch(
    '/data/companies/:companyId/connections/:connectionId/assess/accounts/categories',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DataModel.updateAccountsCategoriesParams,
      body: 'ConfirmCategories',
      response: { 200: DataModel.updateAccountsCategoriesResponse200 },
      detail: {
        tags: ['Categories'],
        summary: 'Confirm categories for accounts',
        description:
          'Comfirms the categories for all or a batch of accounts for a specific connection.',
        operationId: 'update-accounts-categories',
      },
    },
  )
  .get(
    '/data/companies/:companyId/connections/:connectionId/assess/accounts/:accountId/categories',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: DataModel.getAccountCategoryParams,
      response: { 200: 'CategorisedAccount' },
      detail: {
        tags: ['Categories'],
        summary: 'Get suggested and/or confirmed category for a specific account',
        description: 'Get category for specific nominal account.',
        operationId: 'get-account-category',
      },
    },
  )
  .patch(
    '/data/companies/:companyId/connections/:connectionId/assess/accounts/:accountId/categories',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DataModel.updateAccountCategoryParams,
      body: 'ConfirmCategory',
      response: { 200: 'CategorisedAccount' },
      detail: {
        tags: ['Categories'],
        summary: 'Patch account categories',
        description: 'Update category for a specific nominal account',
        operationId: 'update-account-category',
      },
    },
  )
  .get(
    '/data/companies/:companyId/connections/:connectionId/assess/commerceMetrics/customerRetention',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DataModel.getCommerceCustomerRetentionMetricsParams,
      query: DataModel.getCommerceCustomerRetentionMetricsQuery,
      response: { 200: 'Report' },
      detail: {
        tags: ['Reports'],
        summary: 'Get the customer retention metrics for a specific company.',
        description:
          'Gets the customer retention metrics for a specific company connection, over one or more periods of time.',
        operationId: 'get-commerce-customer-retention-metrics',
      },
    },
  )
  .get(
    '/data/companies/:companyId/connections/:connectionId/assess/commerceMetrics/lifetimeValue',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DataModel.getCommerceLifetimeValueMetricsParams,
      query: DataModel.getCommerceLifetimeValueMetricsQuery,
      response: { 200: 'Report' },
      detail: {
        tags: ['Reports'],
        summary: 'Get the lifetime value metric for a specific company.',
        description:
          'Gets the lifetime value metric for a specific company connection, over one or more periods of time.',
        operationId: 'get-commerce-lifetime-value-metrics',
      },
    },
  )
  .get(
    '/data/companies/:companyId/connections/:connectionId/assess/commerceMetrics/orders',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DataModel.getCommerceOrdersMetricsParams,
      query: DataModel.getCommerceOrdersMetricsQuery,
      response: { 200: 'Report' },
      detail: {
        tags: ['Reports'],
        summary: 'Get order information for a specific company',
        description:
          'Gets the order information for a specific company connection, over one or more periods of time.',
        operationId: 'get-commerce-orders-metrics',
      },
    },
  )
  .get(
    '/data/companies/:companyId/connections/:connectionId/assess/commerceMetrics/refunds',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DataModel.getCommerceRefundsMetricsParams,
      query: DataModel.getCommerceRefundsMetricsQuery,
      response: { 200: 'Report' },
      detail: {
        tags: ['Reports'],
        summary: 'Get the refunds information for a specific company',
        description:
          'Gets the refunds information for a specific company connection, over one or more periods of time.',
        operationId: 'get-commerce-refunds-metrics',
      },
    },
  )
  .get(
    '/data/companies/:companyId/connections/:connectionId/assess/commerceMetrics/revenue',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DataModel.getCommerceRevenueMetricsParams,
      query: DataModel.getCommerceRevenueMetricsQuery,
      response: { 200: 'Report' },
      detail: {
        tags: ['Reports'],
        summary: 'Commerce Revenue Metrics',
        description:
          'Get the revenue and revenue growth for a specific company connection, over one or more periods of time.',
        operationId: 'get-commerce-revenue-metrics',
      },
    },
  )
  .get(
    '/data/companies/:companyId/connections/:connectionId/assess/enhancedBalanceSheet',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DataModel.getEnhancedBalanceSheetParams,
      query: DataModel.getEnhancedBalanceSheetQuery,
      response: { 200: 'Report' },
      detail: {
        tags: ['Reports'],
        summary: 'Enhanced Balance Sheet',
        description:
          'Gets a fully categorized balance sheet statement for a given company, over one or more period(s).',
        operationId: 'get-enhanced-balance-sheet',
      },
    },
  )
  .get(
    '/data/companies/:companyId/connections/:connectionId/assess/enhancedProfitAndLoss',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DataModel.getEnhancedProfitAndLossParams,
      query: DataModel.getEnhancedProfitAndLossQuery,
      response: { 200: 'Report' },
      detail: {
        tags: ['Reports'],
        summary: 'Enhanced Profit and Loss',
        description:
          'Gets a fully categorized profit and loss statement for a given company, over one or more period(s).',
        operationId: 'get-enhanced-profit-and-loss',
      },
    },
  )
  .get(
    '/data/companies/:companyId/connections/:connectionId/assess/financialMetrics',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DataModel.getEnhancedFinancialMetricsParams,
      query: DataModel.getEnhancedFinancialMetricsQuery,
      response: { 200: 'FinancialMetrics' },
      detail: {
        tags: ['Reports'],
        summary: 'List financial metrics',
        description:
          'Gets all the available financial metrics for a given company, over one or more periods.',
        operationId: 'get-enhanced-financial-metrics',
      },
    },
  )
  .get(
    '/data/companies/:companyId/connections/:connectionId/assess/subscriptions/mrr',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: DataModel.getRecurringRevenueMetricsParams,
      response: { 200: 'Report' },
      detail: {
        tags: ['Reports'],
        summary: 'Get key metrics for subscription revenue',
        description: 'Gets key metrics for subscription revenue.',
        operationId: 'get-recurring-revenue-metrics',
      },
    },
  )
  .get(
    '/data/companies/:companyId/connections/:connectionId/assess/subscriptions/process',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: DataModel.requestRecurringRevenueMetricsParams,
      response: { 200: 'Report' },
      detail: {
        tags: ['Reports'],
        summary: 'Request production of key subscription revenue metrics',
        description: 'Request production of key subscription revenue metrics.',
        operationId: 'request-recurring-revenue-metrics',
      },
    },
  )
