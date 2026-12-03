import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  ErrorResponseSchema,
  FieldErrorSchema,
  IdResponseSchema,
  MetaSchema,
  PaginationSchema,
  UserSchema,
  UserCreateSchema,
  UserListResponseSchema,
  UserPatchSchema,
  UserResponseSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    FieldError: FieldErrorSchema,
    IdResponse: IdResponseSchema,
    Meta: MetaSchema,
    Pagination: PaginationSchema,
    User: UserSchema,
    UserCreate: UserCreateSchema,
    UserListResponse: UserListResponseSchema,
    UserPatch: UserPatchSchema,
    UserResponse: UserResponseSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.usersListQuery,
    response: {
      200: 'UserListResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Users'], summary: 'List users', operationId: 'usersList' },
  })
  .post('/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserCreate',
    response: {
      201: 'IdResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Users'], summary: 'Create user (admin)', operationId: 'usersCreate' },
  })
  .get('/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersGetParams,
    response: {
      200: 'UserResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Users'], summary: 'Get user', operationId: 'usersGet' },
  })
  .delete('/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersDeleteParams,
    response: {
      204: t.Void(),
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Users'], summary: 'Delete user (admin)', operationId: 'usersDelete' },
  })
  .patch('/users/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.usersUpdateParams,
    body: 'UserPatch',
    response: {
      200: 'IdResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Users'], summary: 'Update user', operationId: 'usersUpdate' },
  })
