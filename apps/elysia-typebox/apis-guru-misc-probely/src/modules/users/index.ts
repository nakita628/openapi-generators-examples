import { Elysia, t } from 'elysia'
import {
  ChangedBySchema,
  UserSchema,
  ChangedSchema,
  IdSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
  UserEmailSchema,
  UserIdSchema,
  UserIsActiveSchema,
  UserIsAdminSchema,
  UserIsBillingAdminSchema,
  UserNameSchema,
  UserTitleSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    ChangedBy: ChangedBySchema,
    User: UserSchema,
    Changed: ChangedSchema,
    Id: IdSchema,
    PaginationCount: PaginationCountSchema,
    PaginationLength: PaginationLengthSchema,
    PaginationPage: PaginationPageSchema,
    PaginationPageTotal: PaginationPageTotalSchema,
    UserEmail: UserEmailSchema,
    UserId: UserIdSchema,
    UserIsActive: UserIsActiveSchema,
    UserIsAdmin: UserIsAdminSchema,
    UserIsBillingAdmin: UserIsBillingAdminSchema,
    UserName: UserNameSchema,
    UserTitle: UserTitleSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getUsersQuery,
    response: { 200: UsersModel.getUsersResponse200, 401: UsersModel.getUsersResponse401 },
    detail: { tags: ['Users'], summary: 'List users', operationId: 'getUsers' },
  })
  .post('/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.postUsersBody,
    response: { 201: 'User' },
    detail: { tags: ['Users'], summary: 'Create/Reactivate a user.', operationId: 'postUsers' },
  })
  .get('/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIdParams,
    response: {
      200: 'User',
      401: UsersModel.getUsersByIdResponse401,
      404: UsersModel.getUsersByIdResponse404,
    },
    detail: { tags: ['Users'], summary: 'Retrieve user', operationId: 'getUsersById' },
  })
  .put('/users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.putUsersByIdParams,
    body: UsersModel.putUsersByIdBody,
    response: {
      200: 'User',
      400: UsersModel.putUsersByIdResponse400,
      401: UsersModel.putUsersByIdResponse401,
      403: UsersModel.putUsersByIdResponse403,
      404: UsersModel.putUsersByIdResponse404,
    },
    detail: { tags: ['Users'], summary: 'Update user', operationId: 'putUsersById' },
  })
  .delete('/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUsersByIdParams,
    response: {
      204: t.Void(),
      401: UsersModel.deleteUsersByIdResponse401,
      403: UsersModel.deleteUsersByIdResponse403,
      404: UsersModel.deleteUsersByIdResponse404,
    },
    detail: { tags: ['Users'], summary: 'Deactivate a user', operationId: 'deleteUsersById' },
  })
  .patch('/users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.patchUsersByIdParams,
    body: UsersModel.patchUsersByIdBody,
    response: {
      200: 'User',
      400: UsersModel.patchUsersByIdResponse400,
      401: UsersModel.patchUsersByIdResponse401,
      403: UsersModel.patchUsersByIdResponse403,
      404: UsersModel.patchUsersByIdResponse404,
    },
    detail: { tags: ['Users'], summary: 'Partial update user', operationId: 'patchUsersById' },
  })
