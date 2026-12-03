import { Elysia } from 'elysia'
import {
  _401ResponseSchema,
  GetAllAccountResponseSchema,
  MessengerAccountResponseSchema,
  VSMAccountResponseSchema,
  WAAccountResponseSchema,
} from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({
    _401Response: _401ResponseSchema,
    GetAllAccountResponse: GetAllAccountResponseSchema,
    MessengerAccountResponse: MessengerAccountResponseSchema,
    VSMAccountResponse: VSMAccountResponseSchema,
    WAAccountResponse: WAAccountResponseSchema,
  })
  .get('/', ({ query }) => { throw new Error('Not implemented') }, {
    query: RootModel.GetAllAccountsQuery,
    response: { 200: RootModel.GetAllAccountsResponse200, 401: '_401Response' },
    detail: {
      tags: ['Account'],
      summary: 'Retrieve all accounts you own',
      operationId: 'GetAllAccounts',
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
    },
  })
