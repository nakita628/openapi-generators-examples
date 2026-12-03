import { Elysia, t } from 'elysia'
import {
  DirectoryObjectSchema,
  ErrorMessageSchema,
  GraphErrorSchema,
  OdataErrorSchema,
  PasswordProfileSchema,
  SignInNameSchema,
  UserSchema,
  UserBaseSchema,
  UserCreateParametersSchema,
  UserGetMemberGroupsParametersSchema,
  UserGetMemberGroupsResultSchema,
  UserListResultSchema,
  UserUpdateParametersSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    DirectoryObject: DirectoryObjectSchema,
    ErrorMessage: ErrorMessageSchema,
    GraphError: GraphErrorSchema,
    OdataError: OdataErrorSchema,
    PasswordProfile: PasswordProfileSchema,
    SignInName: SignInNameSchema,
    User: UserSchema,
    UserBase: UserBaseSchema,
    UserCreateParameters: UserCreateParametersSchema,
    UserGetMemberGroupsParameters: UserGetMemberGroupsParametersSchema,
    UserGetMemberGroupsResult: UserGetMemberGroupsResultSchema,
    UserListResult: UserListResultSchema,
    UserUpdateParameters: UserUpdateParametersSchema,
  })
  .get('/:tenantID/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.Users_ListParams,
    query: UsersModel.Users_ListQuery,
    response: { 200: 'UserListResult', default: 'GraphError' },
    detail: {
      tags: ['User'],
      description: 'Gets list of users for the current tenant.',
      operationId: 'Users_List',
    },
  })
  .post('/:tenantID/users', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.Users_CreateParams,
    query: UsersModel.Users_CreateQuery,
    body: 'UserCreateParameters',
    response: { 201: 'User', default: 'GraphError' },
    detail: { tags: ['User'], description: 'Create a new user.', operationId: 'Users_Create' },
  })
  .post('/:tenantID/users/:upnOrObjectId/getMemberGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.Users_GetMemberGroupsParams,
    query: UsersModel.Users_GetMemberGroupsQuery,
    body: 'UserGetMemberGroupsParameters',
    response: { 200: 'UserGetMemberGroupsResult', default: 'GraphError' },
    detail: {
      tags: ['User'],
      description:
        'Gets a collection that contains the object IDs of the groups of which the user is a member.',
      operationId: 'Users_GetMemberGroups',
    },
  })
  .get('/:tenantID/users/:upnOrObjectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.Users_GetParams,
    query: UsersModel.Users_GetQuery,
    response: { 200: 'User', default: 'GraphError' },
    detail: {
      tags: ['User'],
      description: 'Gets user information from the directory.',
      operationId: 'Users_Get',
    },
  })
  .delete('/:tenantID/users/:upnOrObjectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.Users_DeleteParams,
    query: UsersModel.Users_DeleteQuery,
    response: { 204: t.Void(), default: 'GraphError' },
    detail: { tags: ['User'], description: 'Delete a user.', operationId: 'Users_Delete' },
  })
  .patch('/:tenantID/users/:upnOrObjectId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.Users_UpdateParams,
    query: UsersModel.Users_UpdateQuery,
    body: 'UserUpdateParameters',
    response: { 204: t.Void(), default: 'GraphError' },
    detail: { tags: ['User'], description: 'Updates a user.', operationId: 'Users_Update' },
  })
