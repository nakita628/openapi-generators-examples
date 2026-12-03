import { Elysia } from 'elysia'
import {
  ReportSchema,
  ReportAttributeSchema,
  ReportCellSchema,
  ReportFieldsSchema,
  ReportRowSchema,
  ReportRowsSchema,
  ReportWithRowSchema,
  ReportWithRowsSchema,
  ReportsSchema,
  RowTypeSchema,
  TenNinetyNineContactSchema,
} from '../../components/schemas'
import { ReportsModel } from './model'

export const reports = new Elysia()
  .model({
    Report: ReportSchema,
    ReportAttribute: ReportAttributeSchema,
    ReportCell: ReportCellSchema,
    ReportFields: ReportFieldsSchema,
    ReportRow: ReportRowSchema,
    ReportRows: ReportRowsSchema,
    ReportWithRow: ReportWithRowSchema,
    ReportWithRows: ReportWithRowsSchema,
    Reports: ReportsSchema,
    RowType: RowTypeSchema,
    TenNinetyNineContact: TenNinetyNineContactSchema,
  })
  .get('/Reports/TenNinetyNine', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.getReportTenNinetyNineQuery,
    headers: ReportsModel.getReportTenNinetyNineHeaders,
    response: { 200: 'Reports' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieve reports for 1099',
      operationId: 'getReportTenNinetyNine',
      security: [{ OAuth2: ['accounting.reports.read', 'accounting.reports.tenninetynine.read'] }],
    },
  })
  .get('/Reports/AgedPayablesByContact', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.getReportAgedPayablesByContactQuery,
    headers: ReportsModel.getReportAgedPayablesByContactHeaders,
    response: { 200: 'ReportWithRows' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves report for aged payables by contact',
      operationId: 'getReportAgedPayablesByContact',
      security: [{ OAuth2: ['accounting.reports.read'] }],
    },
  })
  .get('/Reports/AgedReceivablesByContact', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.getReportAgedReceivablesByContactQuery,
    headers: ReportsModel.getReportAgedReceivablesByContactHeaders,
    response: { 200: 'ReportWithRows' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves report for aged receivables by contact',
      operationId: 'getReportAgedReceivablesByContact',
      security: [{ OAuth2: ['accounting.reports.read'] }],
    },
  })
  .get('/Reports/BalanceSheet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.getReportBalanceSheetQuery,
    headers: ReportsModel.getReportBalanceSheetHeaders,
    response: { 200: 'ReportWithRows' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves report for balancesheet',
      operationId: 'getReportBalanceSheet',
      security: [{ OAuth2: ['accounting.reports.read'] }],
    },
  })
  .get('/Reports/BankSummary', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.getReportBankSummaryQuery,
    headers: ReportsModel.getReportBankSummaryHeaders,
    response: { 200: 'ReportWithRows' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves report for bank summary',
      operationId: 'getReportBankSummary',
      security: [{ OAuth2: ['accounting.reports.read'] }],
    },
  })
  .get('/Reports/:ReportID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ReportsModel.getReportFromIdParams,
    headers: ReportsModel.getReportFromIdHeaders,
    response: { 200: 'ReportWithRows' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific report using a unique ReportID',
      operationId: 'getReportFromId',
      security: [{ OAuth2: ['accounting.reports.read'] }],
    },
  })
  .get('/Reports/BudgetSummary', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.getReportBudgetSummaryQuery,
    headers: ReportsModel.getReportBudgetSummaryHeaders,
    response: { 200: 'ReportWithRows' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves report for budget summary',
      operationId: 'getReportBudgetSummary',
      security: [{ OAuth2: ['accounting.reports.read'] }],
    },
  })
  .get('/Reports/ExecutiveSummary', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.getReportExecutiveSummaryQuery,
    headers: ReportsModel.getReportExecutiveSummaryHeaders,
    response: { 200: 'ReportWithRows' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves report for executive summary',
      operationId: 'getReportExecutiveSummary',
      security: [{ OAuth2: ['accounting.reports.read'] }],
    },
  })
  .get('/Reports', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ReportsModel.getReportsListHeaders,
    response: { 200: 'ReportWithRows' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a list of the organistaions unique reports that require a uuid to fetch',
      operationId: 'getReportsList',
      security: [{ OAuth2: ['accounting.reports.read'] }],
    },
  })
  .get('/Reports/ProfitAndLoss', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.getReportProfitAndLossQuery,
    headers: ReportsModel.getReportProfitAndLossHeaders,
    response: { 200: 'ReportWithRows' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves report for profit and loss',
      operationId: 'getReportProfitAndLoss',
      security: [{ OAuth2: ['accounting.reports.read'] }],
    },
  })
  .get('/Reports/TrialBalance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.getReportTrialBalanceQuery,
    headers: ReportsModel.getReportTrialBalanceHeaders,
    response: { 200: 'ReportWithRows' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves report for trial balance',
      operationId: 'getReportTrialBalance',
      security: [{ OAuth2: ['accounting.reports.read'] }],
    },
  })
