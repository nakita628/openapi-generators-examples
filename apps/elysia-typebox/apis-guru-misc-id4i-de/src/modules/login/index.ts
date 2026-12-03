import { Elysia, t } from 'elysia'
import { AccountCredentialsSchema, ApiErrorSchema } from '../../components/schemas'
import { LoginModel } from './model'

export const login = new Elysia()
  .model({ AccountCredentials: AccountCredentialsSchema, ApiError: ApiErrorSchema })
  .post('/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountCredentials',
    response: { 200: t.Void(), 401: 'ApiError' },
    detail: { tags: ['Accounts'], description: 'ID4i API Login', operationId: 'login' },
  })
