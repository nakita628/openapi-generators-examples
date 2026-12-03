import { Elysia } from 'elysia'
import {
  AccountSchema,
  AccountTypeSchema,
  BalanceDetailsSchema,
  ConversionBalancesSchema,
  ConversionDateSchema,
  CurrencyCodeSchema,
  ImportSummarySchema,
  ImportSummaryAccountsSchema,
  ImportSummaryObjectSchema,
  ImportSummaryOrganisationSchema,
  SetupSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SetupModel } from './model'

export const setup = new Elysia()
  .model({
    Account: AccountSchema,
    AccountType: AccountTypeSchema,
    BalanceDetails: BalanceDetailsSchema,
    ConversionBalances: ConversionBalancesSchema,
    ConversionDate: ConversionDateSchema,
    CurrencyCode: CurrencyCodeSchema,
    ImportSummary: ImportSummarySchema,
    ImportSummaryAccounts: ImportSummaryAccountsSchema,
    ImportSummaryObject: ImportSummaryObjectSchema,
    ImportSummaryOrganisation: ImportSummaryOrganisationSchema,
    Setup: SetupSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/Setup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SetupModel.postSetupHeaders,
    body: 'Setup',
    response: { 200: 'ImportSummaryObject' },
    detail: {
      tags: ['Accounting'],
      summary: 'Sets the chart of accounts, the conversion date and conversion balances',
      operationId: 'postSetup',
      security: [{ OAuth2: ['accounting.settings'] }],
    },
  })
