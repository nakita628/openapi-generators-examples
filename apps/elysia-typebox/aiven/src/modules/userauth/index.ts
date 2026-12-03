import { Elysia } from 'elysia'
import {
  UserAuthLoginOptionsRequestBodySchema,
  UserAuthLoginOptionsResponseSchema,
  UserAuthRequestBodySchema,
  UserAuthResponseSchema,
} from '../../components/schemas'
import { UserauthModel } from './model'

export const userauth = new Elysia()
  .model({
    UserAuthLoginOptionsRequestBody: UserAuthLoginOptionsRequestBodySchema,
    UserAuthLoginOptionsResponse: UserAuthLoginOptionsResponseSchema,
    UserAuthRequestBody: UserAuthRequestBodySchema,
    UserAuthResponse: UserAuthResponseSchema,
  })
  .post('/userauth', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserAuthRequestBody',
    response: { 200: 'UserAuthResponse', 403: UserauthModel.UserAuthResponse403 },
    detail: {
      tags: ['Users'],
      summary: 'Authenticate user',
      description: '<p>Authenticate user and return token for following authorizations</p>',
      operationId: 'UserAuth',
    },
  })
  .post('/userauth/login_options', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserAuthLoginOptionsRequestBody',
    response: { 200: 'UserAuthLoginOptionsResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Get available login options',
      description: '<p>Get available user login options</p>',
      operationId: 'UserAuthLoginOptions',
    },
  })
