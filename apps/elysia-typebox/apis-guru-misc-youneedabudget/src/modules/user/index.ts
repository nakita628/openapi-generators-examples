import { Elysia } from 'elysia'
import {
  ErrorDetailSchema,
  ErrorResponseSchema,
  UserSchema,
  UserResponseSchema,
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    ErrorDetail: ErrorDetailSchema,
    ErrorResponse: ErrorResponseSchema,
    User: UserSchema,
    UserResponse: UserResponseSchema,
  })
  .get('/user', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['User'],
      summary: 'User info',
      description: 'Returns authenticated user information',
      operationId: 'getUser',
    },
  })
