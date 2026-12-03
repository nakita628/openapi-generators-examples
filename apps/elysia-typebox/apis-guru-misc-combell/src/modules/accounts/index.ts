import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountDetailSchema,
  AddonSchema,
  BadRequestResponseSchema,
  CreateAccountSchema,
  ServicepackSchema,
  ValidationErrorMessageSchema,
} from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({
    Account: AccountSchema,
    AccountDetail: AccountDetailSchema,
    Addon: AddonSchema,
    BadRequestResponse: BadRequestResponseSchema,
    CreateAccount: CreateAccountSchema,
    Servicepack: ServicepackSchema,
    ValidationErrorMessage: ValidationErrorMessageSchema,
  })
  .get('/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountsModel.GetAccountsQuery,
    response: { 200: AccountsModel.GetAccountsResponse200 },
    detail: { tags: ['Accounts'], summary: 'Overview of accounts', operationId: 'GetAccounts' },
  })
  .post('/accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAccount',
    response: { 202: t.Void(), 400: 'BadRequestResponse' },
    detail: {
      tags: ['Accounts'],
      summary: 'Create a new account',
      description:
        'The creation of an account requires some background processing. There is no instant feedback of the creation status.',
      operationId: 'CreateAccount',
    },
  })
  .get('/accounts/:accountId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.GetAccountParams,
    query: AccountsModel.GetAccountQuery,
    response: { 200: 'AccountDetail' },
    detail: { tags: ['Accounts'], summary: 'Get a specific account', operationId: 'GetAccount' },
  })
