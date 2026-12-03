import { Elysia } from 'elysia'
import {
  CreateAnExternalAccountParametersSchema,
  ErrorSchema,
  ExternalAccountSchema,
  ExternalAccountListSchema,
  UpdateAnExternalAccountParametersSchema,
} from '../../components/schemas'
import { ExternalAccountsModel } from './model'

export const externalAccounts = new Elysia()
  .model({
    CreateAnExternalAccountParameters: CreateAnExternalAccountParametersSchema,
    Error: ErrorSchema,
    ExternalAccount: ExternalAccountSchema,
    ExternalAccountList: ExternalAccountListSchema,
    UpdateAnExternalAccountParameters: UpdateAnExternalAccountParametersSchema,
  })
  .get('/external_accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExternalAccountsModel.list_external_accountsQuery,
    response: { 200: 'ExternalAccountList', default: 'Error' },
    detail: { tags: [], summary: 'List External Accounts', operationId: 'list_external_accounts' },
  })
  .post('/external_accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAnExternalAccountParameters',
    response: { 200: 'ExternalAccount', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Create an External Account',
      operationId: 'create_an_external_account',
    },
  })
  .get('/external_accounts/:external_account_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExternalAccountsModel.retrieve_an_external_accountParams,
    response: { 200: 'ExternalAccount', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve an External Account',
      operationId: 'retrieve_an_external_account',
    },
  })
  .patch('/external_accounts/:external_account_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExternalAccountsModel.update_an_external_accountParams,
    body: 'UpdateAnExternalAccountParameters',
    response: { 200: 'ExternalAccount', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Update an External Account',
      operationId: 'update_an_external_account',
    },
  })
