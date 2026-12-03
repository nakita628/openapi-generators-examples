import { Elysia } from 'elysia'
import {
  BalanceSheetAccountDetailSchema,
  BalanceSheetAccountGroupSchema,
  BalanceSheetAccountTypeSchema,
  BalanceSheetResponseSchema,
  CashBalanceSchema,
  CashflowAccountSchema,
  CashflowActivitySchema,
  CashflowResponseSchema,
  CashflowTypeSchema,
  ContactDetailSchema,
  ContactTotalDetailSchema,
  ContactTotalOtherSchema,
  IncomeByContactResponseSchema,
  ManualJournalTotalSchema,
  PnlAccountSchema,
  PnlAccountClassSchema,
  PnlAccountTypeSchema,
  ProblemSchema,
  ProblemTypeSchema,
  ProfitAndLossResponseSchema,
  TotalDetailSchema,
  TotalOtherSchema,
  TrialBalanceAccountSchema,
  TrialBalanceEntrySchema,
  TrialBalanceMovementSchema,
  TrialBalanceResponseSchema,
} from '../../components/schemas'
import { FinancialstatementsModel } from './model'

export const financialstatements = new Elysia()
  .model({
    BalanceSheetAccountDetail: BalanceSheetAccountDetailSchema,
    BalanceSheetAccountGroup: BalanceSheetAccountGroupSchema,
    BalanceSheetAccountType: BalanceSheetAccountTypeSchema,
    BalanceSheetResponse: BalanceSheetResponseSchema,
    CashBalance: CashBalanceSchema,
    CashflowAccount: CashflowAccountSchema,
    CashflowActivity: CashflowActivitySchema,
    CashflowResponse: CashflowResponseSchema,
    CashflowType: CashflowTypeSchema,
    ContactDetail: ContactDetailSchema,
    ContactTotalDetail: ContactTotalDetailSchema,
    ContactTotalOther: ContactTotalOtherSchema,
    IncomeByContactResponse: IncomeByContactResponseSchema,
    ManualJournalTotal: ManualJournalTotalSchema,
    PnlAccount: PnlAccountSchema,
    PnlAccountClass: PnlAccountClassSchema,
    PnlAccountType: PnlAccountTypeSchema,
    Problem: ProblemSchema,
    ProblemType: ProblemTypeSchema,
    ProfitAndLossResponse: ProfitAndLossResponseSchema,
    TotalDetail: TotalDetailSchema,
    TotalOther: TotalOtherSchema,
    TrialBalanceAccount: TrialBalanceAccountSchema,
    TrialBalanceEntry: TrialBalanceEntrySchema,
    TrialBalanceMovement: TrialBalanceMovementSchema,
    TrialBalanceResponse: TrialBalanceResponseSchema,
  })
  .get('/FinancialStatements/BalanceSheet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: FinancialstatementsModel.getFinancialStatementBalanceSheetQuery,
    headers: FinancialstatementsModel.getFinancialStatementBalanceSheetHeaders,
    response: { 200: 'BalanceSheetResponse', 400: 'Problem', 503: 'Problem' },
    detail: {
      tags: ['Finance'],
      summary: 'Get Balance Sheet report',
      description:
        'The balance sheet report is a standard financial report which describes the financial position of an organisation at a point in time.',
      operationId: 'getFinancialStatementBalanceSheet',
      security: [{ OAuth2: ['finance.statements.read'] }],
    },
  })
  .get('/FinancialStatements/Cashflow', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: FinancialstatementsModel.getFinancialStatementCashflowQuery,
    headers: FinancialstatementsModel.getFinancialStatementCashflowHeaders,
    response: { 200: 'CashflowResponse', 400: 'Problem', 503: 'Problem' },
    detail: {
      tags: ['Finance'],
      summary: 'Get Cash flow report',
      description:
        'The statement of cash flows - direct method, provides the year to date changes in operating, financing and investing cash flow activities for an organisation. Cashflow statement is not available in US region at this stage.',
      operationId: 'getFinancialStatementCashflow',
      security: [{ OAuth2: ['finance.statements.read'] }],
    },
  })
  .get('/FinancialStatements/ProfitAndLoss', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: FinancialstatementsModel.getFinancialStatementProfitAndLossQuery,
    headers: FinancialstatementsModel.getFinancialStatementProfitAndLossHeaders,
    response: { 200: 'ProfitAndLossResponse', 400: 'Problem' },
    detail: {
      tags: ['Finance'],
      summary: 'Get Profit & Loss report',
      description:
        'The profit and loss statement is a standard financial report providing detailed year to date income and expense detail for an organisation.',
      operationId: 'getFinancialStatementProfitAndLoss',
      security: [{ OAuth2: ['finance.statements.read'] }],
    },
  })
  .get('/FinancialStatements/TrialBalance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: FinancialstatementsModel.getFinancialStatementTrialBalanceQuery,
    headers: FinancialstatementsModel.getFinancialStatementTrialBalanceHeaders,
    response: { 200: 'TrialBalanceResponse', 400: 'Problem' },
    detail: {
      tags: ['Finance'],
      summary: 'Get Trial Balance report',
      description:
        'The trial balance provides a detailed list of all accounts of an organisation at a point in time, with revenue and expense items being year to date.',
      operationId: 'getFinancialStatementTrialBalance',
      security: [{ OAuth2: ['finance.statements.read'] }],
    },
  })
  .get('/FinancialStatements/contacts/revenue', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: FinancialstatementsModel.getFinancialStatementContactsRevenueQuery,
    headers: FinancialstatementsModel.getFinancialStatementContactsRevenueHeaders,
    response: { 200: 'IncomeByContactResponse', 400: 'Problem' },
    detail: {
      tags: ['Finance'],
      summary: 'Get revenue by contacts report',
      description:
        'The revenue by contact report provides a year to date profit and loss for customers and suppliers for a given organisation, including detailed contact information.',
      operationId: 'getFinancialStatementContactsRevenue',
      security: [{ OAuth2: ['finance.statements.read'] }],
    },
  })
  .get('/FinancialStatements/contacts/expense', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: FinancialstatementsModel.getFinancialStatementContactsExpenseQuery,
    headers: FinancialstatementsModel.getFinancialStatementContactsExpenseHeaders,
    response: { 200: 'IncomeByContactResponse', 400: 'Problem' },
    detail: {
      tags: ['Finance'],
      summary: 'Get expense by contacts report',
      description:
        'The expense by contact report provides a year to date profit and loss for customers and suppliers for a given organisation, including detailed contact information.',
      operationId: 'getFinancialStatementContactsExpense',
      security: [{ OAuth2: ['finance.statements.read'] }],
    },
  })
