import { Elysia } from 'elysia'
import {
  AccountSchema,
  AccountListSchema,
  CreateAnAccountParametersSchema,
  ErrorSchema,
  UpdateAnAccountParametersSchema,
} from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({
    Account: AccountSchema,
    AccountList: AccountListSchema,
    CreateAnAccountParameters: CreateAnAccountParametersSchema,
    Error: ErrorSchema,
    UpdateAnAccountParameters: UpdateAnAccountParametersSchema,
  })
  .get('/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountsModel.list_accountsQuery,
    response: { 200: 'AccountList', default: 'Error' },
    detail: { tags: [], summary: 'List Accounts', operationId: 'list_accounts' },
  })
  .post('/accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAnAccountParameters',
    response: { 200: 'Account', default: 'Error' },
    detail: { tags: [], summary: 'Create an Account', operationId: 'create_an_account' },
  })
  .get('/accounts/:account_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.retrieve_an_accountParams,
    response: { 200: 'Account', default: 'Error' },
    detail: { tags: [], summary: 'Retrieve an Account', operationId: 'retrieve_an_account' },
  })
  .patch('/accounts/:account_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.update_an_accountParams,
    body: 'UpdateAnAccountParameters',
    response: { 200: 'Account', default: 'Error' },
    detail: { tags: [], summary: 'Update an Account', operationId: 'update_an_account' },
  })
  .post('/accounts/:account_id/close', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.close_an_accountParams,
    response: { 200: 'Account', default: 'Error' },
    detail: { tags: [], summary: 'Close an Account', operationId: 'close_an_account' },
  })
