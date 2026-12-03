import { Elysia } from 'elysia'
import {
  AccountSchema,
  AccountPartialSchema,
  AccountRequestSchema,
  AccountRequestPartialSchema,
  AccountUpdateSchema,
  AccountUpdatePartialSchema,
  AddressSchema,
  AddressPartialSchema,
  BillingInformationSchema,
  BillingInformationPartialSchema,
  ProblemResponseSchema,
  ProblemResponsePartialSchema,
  StatusSchema,
  StatusPartialSchema,
} from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({
    Account: AccountSchema,
    AccountPartial: AccountPartialSchema,
    AccountRequest: AccountRequestSchema,
    AccountRequestPartial: AccountRequestPartialSchema,
    AccountUpdate: AccountUpdateSchema,
    AccountUpdatePartial: AccountUpdatePartialSchema,
    Address: AddressSchema,
    AddressPartial: AddressPartialSchema,
    BillingInformation: BillingInformationSchema,
    BillingInformationPartial: BillingInformationPartialSchema,
    ProblemResponse: ProblemResponseSchema,
    ProblemResponsePartial: ProblemResponsePartialSchema,
    Status: StatusSchema,
    StatusPartial: StatusPartialSchema,
  })
  .get('/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountsModel.accounts_listQuery,
    response: {
      200: AccountsModel.accounts_listResponse200,
      400: AccountsModel.accounts_listResponse400,
      401: AccountsModel.accounts_listResponse401,
      403: AccountsModel.accounts_listResponse403,
    },
    detail: {
      tags: ['accounts'],
      description:
        'Retrieve a list of `Account`s.\n\nThis includes all accounts the currently authorized account\nis managing and the current account itself.',
      operationId: 'accounts_list',
    },
  })
  .post('/accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountRequest',
    response: {
      201: 'Account',
      400: AccountsModel.accounts_createResponse400,
      401: AccountsModel.accounts_createResponse401,
      403: AccountsModel.accounts_createResponse403,
    },
    detail: {
      tags: ['accounts'],
      description: 'Create a new account.',
      operationId: 'accounts_create',
    },
  })
  .get('/accounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_readParams,
    response: {
      200: 'Account',
      401: AccountsModel.accounts_readResponse401,
      403: AccountsModel.accounts_readResponse403,
      404: AccountsModel.accounts_readResponse404,
    },
    detail: {
      tags: ['accounts'],
      description: 'Get a single account.',
      operationId: 'accounts_read',
    },
  })
  .put('/accounts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_updateParams,
    body: 'AccountUpdate',
    response: {
      202: 'Account',
      400: AccountsModel.accounts_updateResponse400,
      401: AccountsModel.accounts_updateResponse401,
      403: AccountsModel.accounts_updateResponse403,
      404: AccountsModel.accounts_updateResponse404,
    },
    detail: {
      tags: ['accounts'],
      description: 'Update the entire account.',
      operationId: 'accounts_update',
    },
  })
  .delete('/accounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_destroyParams,
    response: {
      200: 'Account',
      401: AccountsModel.accounts_destroyResponse401,
      403: AccountsModel.accounts_destroyResponse403,
      404: AccountsModel.accounts_destroyResponse404,
    },
    detail: {
      tags: ['accounts'],
      description:
        'Accounts can be deleted, when all services and configs\nare decommissioned or the account is not longer referenced\ne.g. as a `managing_account` or `billing_account`.\n\nDeleting an account will cascade to `contacts` and\n`role-assignments`.\n\nThe request will immediately fail, if the above preconditions\nare not met.',
      operationId: 'accounts_destroy',
    },
  })
  .patch('/accounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_partial_updateParams,
    response: {
      202: 'Account',
      400: AccountsModel.accounts_partial_updateResponse400,
      401: AccountsModel.accounts_partial_updateResponse401,
      403: AccountsModel.accounts_partial_updateResponse403,
      404: AccountsModel.accounts_partial_updateResponse404,
    },
    detail: {
      tags: ['accounts'],
      description: 'Update parts of an account.',
      operationId: 'accounts_partial_update',
    },
  })
