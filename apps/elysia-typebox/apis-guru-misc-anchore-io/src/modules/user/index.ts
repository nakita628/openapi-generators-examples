import { Elysia } from 'elysia'
import {
  AccessCredentialSchema,
  ApiErrorResponseSchema,
  CredentialListSchema,
  UserSchema,
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    AccessCredential: AccessCredentialSchema,
    ApiErrorResponse: ApiErrorResponseSchema,
    CredentialList: CredentialListSchema,
    User: UserSchema,
  })
  .get('/user', () => { throw new Error('Not implemented') }, {
    response: { 200: 'User', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Identity'],
      summary: 'List authenticated user info',
      operationId: 'get_user',
    },
  })
  .get('/user/credentials', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CredentialList', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Identity'],
      summary: 'Get current credential summary',
      operationId: 'get_credentials',
    },
  })
  .post('/user/credentials', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccessCredential',
    response: { 200: 'User', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Identity'],
      summary: 'add/replace credential',
      operationId: 'add_credential',
    },
  })
