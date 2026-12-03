import { Elysia } from 'elysia'
import {
  EnhancedCashFlowTransactionsSchema,
  EnhancedInvoicesReportSchema,
  EnhancedReportSchema,
} from '../../components/schemas'
import { CompaniesModel } from './model'

export const companies = new Elysia()
  .model({
    EnhancedCashFlowTransactions: EnhancedCashFlowTransactionsSchema,
    EnhancedInvoicesReport: EnhancedInvoicesReportSchema,
    EnhancedReport: EnhancedReportSchema,
  })
  .get('/companies/:companyId/reports/enhancedBalanceSheet/accounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getAccountsForEnhancedBalanceSheetParams,
    query: CompaniesModel.getAccountsForEnhancedBalanceSheetQuery,
    response: { 200: 'EnhancedReport' },
    detail: {
      tags: ['Reports'],
      summary: 'Enhanced Balance Sheet Accounts',
      description:
        'The Enhanced Balance Sheet Accounts endpoint returns a list of categorized accounts that appear on a company’s Balance Sheet along with a balance per financial statement date.\n\nCodat suggests a category for each account automatically, but you can [change it](/docs/assess-categorizing-accounts-ecommerce-lending) to a more suitable one.',
      operationId: 'get-accounts-for-enhanced-balance-sheet',
    },
  })
  .get('/companies/:companyId/reports/enhancedCashFlow/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getEnhancedCashFlowTransactionsParams,
    query: CompaniesModel.getEnhancedCashFlowTransactionsQuery,
    response: { 200: 'EnhancedCashFlowTransactions' },
    detail: {
      tags: ['Reports'],
      summary: 'Get enhanced cash flow report',
      description:
        "The Enhanced Cash Flow Transactions endpoint provides a fully categorized list of banking transactions for a company. Accounts and transaction data are obtained from the company's banking data sources.",
      operationId: 'get-enhanced-cash-flow-transactions',
    },
  })
  .get('/companies/:companyId/reports/enhancedInvoices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getEnhancedInvoicesReportParams,
    query: CompaniesModel.getEnhancedInvoicesReportQuery,
    response: { 200: 'EnhancedInvoicesReport' },
    detail: {
      tags: ['Reports'],
      summary: 'Enhanced Invoices Report',
      description: 'Gets a list of invoices linked to the corresponding banking transaction',
      operationId: 'get-enhanced-invoices-report',
    },
  })
  .get('/companies/:companyId/reports/enhancedProfitAndLoss/accounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getAccountsForEnhancedProfitAndLossParams,
    query: CompaniesModel.getAccountsForEnhancedProfitAndLossQuery,
    response: { 200: 'EnhancedReport' },
    detail: {
      tags: ['Reports'],
      summary: 'Enhanced Profit and Loss Accounts',
      description:
        'The Enhanced Profit and Loss Accounts endpoint returns a list of categorized accounts that appear on a company’s Profit and Loss. It also includes a balance per the financial statement date.\n\nCodat suggests a category for each account automatically, but you can [change it](/docs/assess-categorizing-accounts-ecommerce-lending) to a more suitable one.',
      operationId: 'get-accounts-for-enhanced-profit-and-loss',
    },
  })
