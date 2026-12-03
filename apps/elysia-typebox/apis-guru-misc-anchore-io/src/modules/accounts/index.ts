import { Elysia, t } from 'elysia'
import {
  AccessCredentialSchema,
  AccountSchema,
  AccountCreationRequestSchema,
  AccountListSchema,
  AccountStatusSchema,
  ApiErrorResponseSchema,
  CredentialListSchema,
  UserSchema,
  UserCreationRequestSchema,
} from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({
    AccessCredential: AccessCredentialSchema,
    Account: AccountSchema,
    AccountCreationRequest: AccountCreationRequestSchema,
    AccountList: AccountListSchema,
    AccountStatus: AccountStatusSchema,
    ApiErrorResponse: ApiErrorResponseSchema,
    CredentialList: CredentialListSchema,
    User: UserSchema,
    UserCreationRequest: UserCreationRequestSchema,
  })
  .get('/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountsModel.list_accountsQuery,
    response: { 200: 'AccountList', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['User Management'],
      summary: 'List user summaries. Only available to the system admin user.',
      operationId: 'list_accounts',
    },
  })
  .post('/accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountCreationRequest',
    response: { 200: 'Account', 409: 'ApiErrorResponse', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['User Management'],
      summary: 'Create a new user. Only avaialble to admin user.',
      operationId: 'create_account',
    },
  })
  .get('/accounts/:accountname', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.get_accountParams,
    response: { 200: 'Account', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['User Management'],
      summary:
        'Get info about an user. Only available to admin user. Uses the main user Id, not a username.',
      operationId: 'get_account',
    },
  })
  .delete('/accounts/:accountname', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.delete_accountParams,
    response: { 204: t.Void(), 500: 'ApiErrorResponse' },
    detail: {
      tags: ['User Management'],
      summary:
        'Delete the specified account, only allowed if the account is in the disabled state. All users will be deleted along with the account and all resources will be garbage collected',
      operationId: 'delete_account',
    },
  })
  .put('/accounts/:accountname/state', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.update_account_stateParams,
    body: 'AccountStatus',
    response: { 200: 'AccountStatus', 400: 'ApiErrorResponse', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['User Management'],
      summary:
        'Update the state of an account to either enabled or disabled. For deletion use the DELETE route',
      operationId: 'update_account_state',
    },
  })
  .get('/accounts/:accountname/users', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.list_usersParams,
    response: { 200: AccountsModel.list_usersResponse200, 500: 'ApiErrorResponse' },
    detail: {
      tags: ['User Management'],
      summary: 'List accounts for the user',
      operationId: 'list_users',
    },
  })
  .post('/accounts/:accountname/users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.create_userParams,
    body: 'UserCreationRequest',
    response: { 200: 'User' },
    detail: { tags: ['User Management'], summary: 'Create a new user', operationId: 'create_user' },
  })
  .get('/accounts/:accountname/users/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.get_account_userParams,
    response: { 200: 'User', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['User Management'],
      summary: 'Get a specific user in the specified account',
      operationId: 'get_account_user',
    },
  })
  .delete('/accounts/:accountname/users/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.delete_userParams,
    response: { 204: t.Void(), 500: 'ApiErrorResponse' },
    detail: {
      tags: ['User Management'],
      summary:
        'Delete a specific user credential by username of the credential. Cannot be the credential used to authenticate the request.',
      operationId: 'delete_user',
    },
  })
  .get('/accounts/:accountname/users/:username/credentials', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.list_user_credentialsParams,
    response: { 200: 'CredentialList', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['User Management'],
      summary: 'Get current credential summary',
      operationId: 'list_user_credentials',
    },
  })
  .post('/accounts/:accountname/users/:username/credentials', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.create_user_credentialParams,
    body: 'AccessCredential',
    response: { 200: 'User', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['User Management'],
      summary: 'add/replace credential',
      operationId: 'create_user_credential',
    },
  })
  .delete('/accounts/:accountname/users/:username/credentials', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.delete_user_credentialParams,
    query: AccountsModel.delete_user_credentialQuery,
    response: { 204: t.Void(), 400: t.Void(), 500: 'ApiErrorResponse' },
    detail: {
      tags: ['User Management'],
      summary: 'Delete a credential by type',
      operationId: 'delete_user_credential',
    },
  })
