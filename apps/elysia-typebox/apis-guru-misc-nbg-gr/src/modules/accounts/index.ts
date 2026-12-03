import { Elysia, t } from 'elysia'
import {
  ErrorCodeSchema,
  LinksSchema,
  MetaSchema,
  OBAccount6Schema,
  OBActiveOrHistoricCurrencyAndAmountSchema,
  OBBalanceType1CodeSchema,
  OBBeneficiary5Schema,
  OBBeneficiaryType1CodeSchema,
  OBBranchAndFinancialInstitutionIdentification5Schema,
  OBCashAccount5Schema,
  OBCashAccount6Schema,
  OBCashBalance1Schema,
  OBCreditDebitCodeSchema,
  OBCreditLine1Schema,
  OBEntryStatus1CodeSchema,
  OBError1Schema,
  OBErrorResponse1Schema,
  OBExternalAccountSubType1CodeSchema,
  OBExternalAccountType1CodeSchema,
  OBExternalLimitType1CodeSchema,
  OBExternalScheduleType1CodeSchema,
  OBExternalStandingOrderStatus1CodeSchema,
  OBExternalStatementType1CodeSchema,
  OBParty2Schema,
  OBReadAccount5Schema,
  OBReadBalance1Schema,
  OBReadBeneficiary5Schema,
  OBReadDataAccount5Schema,
  OBReadDataBalance1Schema,
  OBReadDataBeneficiary5Schema,
  OBReadDataParty2Schema,
  OBReadDataParty3Schema,
  OBReadDataScheduledPayment3Schema,
  OBReadDataStandingOrder5Schema,
  OBReadDataStatement2Schema,
  OBReadDataTransaction6Schema,
  OBReadParty2Schema,
  OBReadParty3Schema,
  OBReadScheduledPayment3Schema,
  OBReadStandingOrder6Schema,
  OBReadStatement2Schema,
  OBReadTransaction6Schema,
  OBScheduledPayment3Schema,
  OBStandingOrder5Schema,
  OBStatement2Schema,
  OBTransaction6Schema,
  OBTransactionCashBalanceSchema,
  ProprietaryBankTransactionCodeStructure1Schema,
} from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({
    ErrorCode: ErrorCodeSchema,
    Links: LinksSchema,
    Meta: MetaSchema,
    OBAccount6: OBAccount6Schema,
    OBActiveOrHistoricCurrencyAndAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
    OBBalanceType1Code: OBBalanceType1CodeSchema,
    OBBeneficiary5: OBBeneficiary5Schema,
    OBBeneficiaryType1Code: OBBeneficiaryType1CodeSchema,
    OBBranchAndFinancialInstitutionIdentification5:
      OBBranchAndFinancialInstitutionIdentification5Schema,
    OBCashAccount5: OBCashAccount5Schema,
    OBCashAccount6: OBCashAccount6Schema,
    OBCashBalance1: OBCashBalance1Schema,
    OBCreditDebitCode: OBCreditDebitCodeSchema,
    OBCreditLine1: OBCreditLine1Schema,
    OBEntryStatus1Code: OBEntryStatus1CodeSchema,
    OBError1: OBError1Schema,
    OBErrorResponse1: OBErrorResponse1Schema,
    OBExternalAccountSubType1Code: OBExternalAccountSubType1CodeSchema,
    OBExternalAccountType1Code: OBExternalAccountType1CodeSchema,
    OBExternalLimitType1Code: OBExternalLimitType1CodeSchema,
    OBExternalScheduleType1Code: OBExternalScheduleType1CodeSchema,
    OBExternalStandingOrderStatus1Code: OBExternalStandingOrderStatus1CodeSchema,
    OBExternalStatementType1Code: OBExternalStatementType1CodeSchema,
    OBParty2: OBParty2Schema,
    OBReadAccount5: OBReadAccount5Schema,
    OBReadBalance1: OBReadBalance1Schema,
    OBReadBeneficiary5: OBReadBeneficiary5Schema,
    OBReadDataAccount5: OBReadDataAccount5Schema,
    OBReadDataBalance1: OBReadDataBalance1Schema,
    OBReadDataBeneficiary5: OBReadDataBeneficiary5Schema,
    OBReadDataParty2: OBReadDataParty2Schema,
    OBReadDataParty3: OBReadDataParty3Schema,
    OBReadDataScheduledPayment3: OBReadDataScheduledPayment3Schema,
    OBReadDataStandingOrder5: OBReadDataStandingOrder5Schema,
    OBReadDataStatement2: OBReadDataStatement2Schema,
    OBReadDataTransaction6: OBReadDataTransaction6Schema,
    OBReadParty2: OBReadParty2Schema,
    OBReadParty3: OBReadParty3Schema,
    OBReadScheduledPayment3: OBReadScheduledPayment3Schema,
    OBReadStandingOrder6: OBReadStandingOrder6Schema,
    OBReadStatement2: OBReadStatement2Schema,
    OBReadTransaction6: OBReadTransaction6Schema,
    OBScheduledPayment3: OBScheduledPayment3Schema,
    OBStandingOrder5: OBStandingOrder5Schema,
    OBStatement2: OBStatement2Schema,
    OBTransaction6: OBTransaction6Schema,
    OBTransactionCashBalance: OBTransactionCashBalanceSchema,
    ProprietaryBankTransactionCodeStructure1: ProprietaryBankTransactionCodeStructure1Schema,
  })
  .get('/accounts', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AccountsModel.getAccountsHeaders,
    response: {
      200: 'OBReadAccount5',
      400: 'OBErrorResponse1',
      401: t.Void(),
      403: 'OBErrorResponse1',
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: 'OBErrorResponse1',
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Get Accounts',
      description: 'Get Accounts',
      operationId: 'getAccounts',
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
    },
  })
  .get('/accounts/:accountId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByAccountIdParams,
    headers: AccountsModel.getAccountsByAccountIdHeaders,
    response: {
      200: 'OBReadAccount5',
      400: 'OBErrorResponse1',
      401: t.Void(),
      403: 'OBErrorResponse1',
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: 'OBErrorResponse1',
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Get Accounts',
      description: 'Get Accounts by Account ID',
      operationId: 'getAccountsByAccountId',
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
    },
  })
  .get('/accounts/:accountId/balances', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByAccountIdBalancesParams,
    headers: AccountsModel.getAccountsByAccountIdBalancesHeaders,
    response: {
      200: 'OBReadBalance1',
      400: 'OBErrorResponse1',
      401: t.Void(),
      403: 'OBErrorResponse1',
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: 'OBErrorResponse1',
    },
    detail: {
      tags: ['Balances'],
      summary: 'Get Balances',
      description: 'Get Balances by Account ID',
      operationId: 'getAccountsByAccountIdBalances',
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
    },
  })
  .get('/accounts/:accountId/beneficiaries', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByAccountIdBeneficiariesParams,
    headers: AccountsModel.getAccountsByAccountIdBeneficiariesHeaders,
    response: {
      200: 'OBReadBeneficiary5',
      400: 'OBErrorResponse1',
      401: t.Void(),
      403: 'OBErrorResponse1',
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: 'OBErrorResponse1',
    },
    detail: {
      tags: ['Beneficiaries'],
      summary: 'Get Beneficiaries',
      description: 'Get Beneficiaries by Account ID',
      operationId: 'getAccountsByAccountIdBeneficiaries',
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
    },
  })
  .get('/accounts/:accountId/parties', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByAccountIdPartiesParams,
    headers: AccountsModel.getAccountsByAccountIdPartiesHeaders,
    response: {
      200: 'OBReadParty3',
      400: 'OBErrorResponse1',
      401: t.Void(),
      403: 'OBErrorResponse1',
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: 'OBErrorResponse1',
    },
    detail: {
      tags: ['Parties'],
      summary: 'Get Parties',
      description: 'Get Parties by Account ID',
      operationId: 'getAccountsByAccountIdParties',
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
    },
  })
  .get('/accounts/:accountId/party', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByAccountIdPartyParams,
    headers: AccountsModel.getAccountsByAccountIdPartyHeaders,
    response: {
      200: 'OBReadParty2',
      400: 'OBErrorResponse1',
      401: t.Void(),
      403: 'OBErrorResponse1',
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: 'OBErrorResponse1',
    },
    detail: {
      tags: ['Parties'],
      summary: 'Get Party',
      description: 'Get Party by Account ID',
      operationId: 'getAccountsByAccountIdParty',
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
    },
  })
  .get('/accounts/:accountId/scheduled-payments', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByAccountIdScheduledPaymentsParams,
    headers: AccountsModel.getAccountsByAccountIdScheduledPaymentsHeaders,
    response: {
      200: 'OBReadScheduledPayment3',
      400: 'OBErrorResponse1',
      401: t.Void(),
      403: 'OBErrorResponse1',
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: 'OBErrorResponse1',
    },
    detail: {
      tags: ['ScheduledPayments'],
      summary: 'Get Scheduled Payments',
      description: 'Get Scheduled Payments by Account ID',
      operationId: 'getAccountsByAccountIdScheduledPayments',
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
    },
  })
  .get('/accounts/:accountId/standing-orders', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByAccountIdStandingOrdersParams,
    headers: AccountsModel.getAccountsByAccountIdStandingOrdersHeaders,
    response: {
      200: 'OBReadStandingOrder6',
      400: 'OBErrorResponse1',
      401: t.Void(),
      403: 'OBErrorResponse1',
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: 'OBErrorResponse1',
    },
    detail: {
      tags: ['StandingOrders'],
      summary: 'Get Standing Orders',
      description: 'Get Standing Orders by Account ID',
      operationId: 'getAccountsByAccountIdStandingOrders',
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
    },
  })
  .get('/accounts/:accountId/statements', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByAccountIdStatementsParams,
    query: AccountsModel.getAccountsByAccountIdStatementsQuery,
    headers: AccountsModel.getAccountsByAccountIdStatementsHeaders,
    response: {
      200: 'OBReadStatement2',
      400: 'OBErrorResponse1',
      401: t.Void(),
      403: 'OBErrorResponse1',
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: 'OBErrorResponse1',
    },
    detail: {
      tags: ['Statements'],
      summary: 'Get Statements',
      description: 'Get Statements by Account ID',
      operationId: 'getAccountsByAccountIdStatements',
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
    },
  })
  .get('/accounts/:accountId/statements/:statementId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByAccountIdStatementsByStatementIdParams,
    headers: AccountsModel.getAccountsByAccountIdStatementsByStatementIdHeaders,
    response: {
      200: 'OBReadStatement2',
      400: 'OBErrorResponse1',
      401: t.Void(),
      403: 'OBErrorResponse1',
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: 'OBErrorResponse1',
    },
    detail: {
      tags: ['Statements'],
      summary: 'Get Statements',
      description: 'Get Statements by Account ID and Statement ID',
      operationId: 'getAccountsByAccountIdStatementsByStatementId',
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
    },
  })
  .get('/accounts/:accountId/statements/:statementId/file', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByAccountIdStatementsByStatementIdFileParams,
    headers: AccountsModel.getAccountsByAccountIdStatementsByStatementIdFileHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Statements'],
      summary: 'Get Statements',
      description: 'Get Statement PDF File by Account ID and Statement ID',
      operationId: 'getAccountsByAccountIdStatementsByStatementIdFile',
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
    },
  })
  .get('/accounts/:accountId/statements/:statementId/transactions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByAccountIdStatementsByStatementIdTransactionsParams,
    headers: AccountsModel.getAccountsByAccountIdStatementsByStatementIdTransactionsHeaders,
    response: {
      200: 'OBReadTransaction6',
      400: 'OBErrorResponse1',
      401: t.Void(),
      403: 'OBErrorResponse1',
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: 'OBErrorResponse1',
    },
    detail: {
      tags: ['Transactions'],
      summary: 'Get Transactions',
      description: 'Get Transactions by Account ID and Statement ID',
      operationId: 'getAccountsByAccountIdStatementsByStatementIdTransactions',
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
    },
  })
  .get('/accounts/:accountId/transactions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByAccountIdTransactionsParams,
    query: AccountsModel.getAccountsByAccountIdTransactionsQuery,
    headers: AccountsModel.getAccountsByAccountIdTransactionsHeaders,
    response: {
      200: 'OBReadTransaction6',
      400: 'OBErrorResponse1',
      401: t.Void(),
      403: 'OBErrorResponse1',
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: 'OBErrorResponse1',
    },
    detail: {
      tags: ['Transactions'],
      summary: 'Get Transactions',
      description: 'Get Transactions by Account ID',
      operationId: 'getAccountsByAccountIdTransactions',
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
    },
  })
