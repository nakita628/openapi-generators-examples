import { Elysia } from 'elysia'
import {
  AccountSchema,
  AccountBankDetailsItemSchema,
  AccountBankDetailsItemsSchema,
  AccountCurrencySchema,
  AccountsSchema,
  BankCountryCodeSchema,
  BeneficiaryAddressSchema,
  ErrorSchema,
  EstimatedTimeSchema,
  PaymentSystemSchema,
} from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({
    Account: AccountSchema,
    AccountBankDetailsItem: AccountBankDetailsItemSchema,
    AccountBankDetailsItems: AccountBankDetailsItemsSchema,
    AccountCurrency: AccountCurrencySchema,
    Accounts: AccountsSchema,
    BankCountryCode: BankCountryCodeSchema,
    BeneficiaryAddress: BeneficiaryAddressSchema,
    Error: ErrorSchema,
    EstimatedTime: EstimatedTimeSchema,
    PaymentSystem: PaymentSystemSchema,
  })
  .get('/accounts', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AccountsModel.getAccountsHeaders,
    response: { 200: 'Accounts', default: 'Error' },
    detail: {
      tags: ['Accounts'],
      summary: 'Retrieve all accounts',
      description:
        'Get a list of all your accounts.\n\nFor more information, see the guides: [Get your account details](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/manage-your-accounts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounts** | Accounts | Read | `accounts:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getAccounts',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .get('/accounts/:account_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountParams,
    headers: AccountsModel.getAccountHeaders,
    response: { 200: 'Account', default: 'Error' },
    detail: {
      tags: ['Accounts'],
      summary: 'Retrieve an account',
      description:
        'Get the information about one of your accounts.\nSpecify the account by its ID.\n\nFor more information, see the guides: [Get your account details](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/manage-your-accounts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounts** | Accounts | Read | `accounts:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getAccount',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .get('/accounts/:account_id/bank-details', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountDetailsParams,
    headers: AccountsModel.getAccountDetailsHeaders,
    response: { 200: 'AccountBankDetailsItems', default: 'Error' },
    detail: {
      tags: ['Accounts'],
      summary: "Retrieve account's full bank details",
      description:
        'Get all the bank details of one of your accounts.\nSpecify the account by its ID.\n\nFor more information, see the guides: [Get your account details](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/manage-your-accounts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounts** | Accounts | Read | `accounts:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getAccountDetails',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
