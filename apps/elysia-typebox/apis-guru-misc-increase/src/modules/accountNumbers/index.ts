import { Elysia } from 'elysia'
import {
  AccountNumberSchema,
  AccountNumberListSchema,
  CreateAnAccountNumberParametersSchema,
  ErrorSchema,
  UpdateAnAccountNumberParametersSchema,
} from '../../components/schemas'
import { AccountNumbersModel } from './model'

export const accountNumbers = new Elysia()
  .model({
    AccountNumber: AccountNumberSchema,
    AccountNumberList: AccountNumberListSchema,
    CreateAnAccountNumberParameters: CreateAnAccountNumberParametersSchema,
    Error: ErrorSchema,
    UpdateAnAccountNumberParameters: UpdateAnAccountNumberParametersSchema,
  })
  .get('/account_numbers', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountNumbersModel.list_account_numbersQuery,
    response: { 200: 'AccountNumberList', default: 'Error' },
    detail: { tags: [], summary: 'List Account Numbers', operationId: 'list_account_numbers' },
  })
  .post('/account_numbers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAnAccountNumberParameters',
    response: { 200: 'AccountNumber', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Create an Account Number',
      operationId: 'create_an_account_number',
    },
  })
  .get('/account_numbers/:account_number_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountNumbersModel.retrieve_an_account_numberParams,
    response: { 200: 'AccountNumber', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve an Account Number',
      operationId: 'retrieve_an_account_number',
    },
  })
  .patch('/account_numbers/:account_number_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountNumbersModel.update_an_account_numberParams,
    body: 'UpdateAnAccountNumberParameters',
    response: { 200: 'AccountNumber', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Update an Account Number',
      operationId: 'update_an_account_number',
    },
  })
