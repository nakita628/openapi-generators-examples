import { Elysia } from 'elysia'
import { AccountTypeSchema } from '../../components/schemas'
import { AccountTypesModel } from './model'

export const accountTypes = new Elysia()
  .model({ AccountType: AccountTypeSchema })
  .get('/account_types', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountTypesModel.getAccount_typesQuery,
    response: { 200: AccountTypesModel.getAccount_typesResponse200 },
    detail: { tags: ['Banks'], summary: 'Get account types', operationId: 'getAccount_types' },
  })
  .get('/account_types/:id_account_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountTypesModel.getAccount_typesById_account_typeParams,
    query: AccountTypesModel.getAccount_typesById_account_typeQuery,
    response: { 200: 'AccountType' },
    detail: {
      tags: ['Banks'],
      summary: 'Get an account type',
      operationId: 'getAccount_typesById_account_type',
    },
  })
