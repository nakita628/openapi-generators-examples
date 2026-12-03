import { Elysia, t } from 'elysia'
import {
  CreateUserRequestBodySchema,
  DetailedUserResponseSchema,
  DetailedUserResponseItemSchema,
  ErrorSchema,
  LoginAdminRequestBodySchema,
  MetaSchema,
  ResponseSchema,
  UpdateUserRequestBodySchema,
  UserLoginResponseSchema,
  UserLoginResponseItemSchema,
  UserResponseSchema,
  UserResponseItemSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    CreateUserRequestBody: CreateUserRequestBodySchema,
    DetailedUserResponse: DetailedUserResponseSchema,
    DetailedUserResponseItem: DetailedUserResponseItemSchema,
    Error: ErrorSchema,
    LoginAdminRequestBody: LoginAdminRequestBodySchema,
    Meta: MetaSchema,
    Response: ResponseSchema,
    UpdateUserRequestBody: UpdateUserRequestBodySchema,
    UserLoginResponse: UserLoginResponseSchema,
    UserLoginResponseItem: UserLoginResponseItemSchema,
    UserResponse: UserResponseSchema,
    UserResponseItem: UserResponseItemSchema,
    UserRole: UserRoleSchema,
  })
  .post('/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateUserRequestBody',
    response: { 200: 'UserResponse' },
    detail: { tags: ['Users'], summary: 'Create-User', operationId: 'CreateUser' },
  })
  .post('/users/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LoginAdminRequestBody',
    response: { 200: 'UserLoginResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Login-User',
      operationId: 'LoginUser',
      security: [{ httpBasic: [] }],
    },
  })
  .post('/users/logout', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Users'], summary: 'Logout-User', operationId: 'LogoutUser' },
  })
  .get('/users/:UserUsername', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetUserParams,
    response: { 200: 'DetailedUserResponse' },
    detail: { tags: ['Users'], summary: 'Get-User', operationId: 'GetUser' },
  })
  .put('/users/:UserUsername', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UpdateUserParams,
    body: 'UpdateUserRequestBody',
    response: { 200: 'UserResponse' },
    detail: { tags: ['Users'], summary: 'Update-User', operationId: 'UpdateUser' },
  })
  .delete('/users/:UserUsername', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.DeleteUserParams,
    response: { 200: 'UserResponse' },
    detail: { tags: ['Users'], summary: 'Delete-User', operationId: 'DeleteUser' },
  })
