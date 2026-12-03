import { Elysia } from 'elysia'
import { AccountSchema, ApiErrorResponseSchema } from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({ Account: AccountSchema, ApiErrorResponse: ApiErrorResponseSchema })
  .get('/account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Account', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Identity'],
      summary: 'List the account for the authenticated user',
      operationId: 'get_users_account',
    },
  })
