import { Elysia, t } from 'elysia'
import {
  GroupSchema,
  IPNetworkSchema,
  NestedGroupSchema,
  NestedUserSchema,
  ObjectPermissionSchema,
  TokenSchema,
  UserSchema,
  WritableObjectPermissionSchema,
  WritableTokenSchema,
  WritableUserSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    Group: GroupSchema,
    IPNetwork: IPNetworkSchema,
    NestedGroup: NestedGroupSchema,
    NestedUser: NestedUserSchema,
    ObjectPermission: ObjectPermissionSchema,
    Token: TokenSchema,
    User: UserSchema,
    WritableObjectPermission: WritableObjectPermissionSchema,
    WritableToken: WritableTokenSchema,
    WritableUser: WritableUserSchema,
  })
  .get('/users/config', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      description: 'Return the UserConfig for the currently authenticated User.',
      operationId: 'users_config_list',
    },
  })
  .get('/users/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.users_groups_listQuery,
    response: { 200: UsersModel.users_groups_listResponse200 },
    detail: { tags: ['users'], operationId: 'users_groups_list' },
  })
  .put('/users/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Group',
    response: { 200: 'Group' },
    detail: { tags: ['users'], operationId: 'users_groups_bulk_update' },
  })
  .post('/users/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Group',
    response: { 201: 'Group' },
    detail: { tags: ['users'], operationId: 'users_groups_create' },
  })
  .delete('/users/groups', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['users'], operationId: 'users_groups_bulk_delete' },
  })
  .patch('/users/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Group',
    response: { 200: 'Group' },
    detail: { tags: ['users'], operationId: 'users_groups_bulk_partial_update' },
  })
  .get('/users/groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_groups_readParams,
    response: { 200: 'Group' },
    detail: { tags: ['users'], operationId: 'users_groups_read' },
  })
  .put('/users/groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_groups_updateParams,
    body: 'Group',
    response: { 200: 'Group' },
    detail: { tags: ['users'], operationId: 'users_groups_update' },
  })
  .delete('/users/groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_groups_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['users'], operationId: 'users_groups_delete' },
  })
  .patch('/users/groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_groups_partial_updateParams,
    body: 'Group',
    response: { 200: 'Group' },
    detail: { tags: ['users'], operationId: 'users_groups_partial_update' },
  })
  .get('/users/permissions', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.users_permissions_listQuery,
    response: { 200: UsersModel.users_permissions_listResponse200 },
    detail: { tags: ['users'], operationId: 'users_permissions_list' },
  })
  .put('/users/permissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableObjectPermission',
    response: { 200: 'ObjectPermission' },
    detail: { tags: ['users'], operationId: 'users_permissions_bulk_update' },
  })
  .post('/users/permissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableObjectPermission',
    response: { 201: 'ObjectPermission' },
    detail: { tags: ['users'], operationId: 'users_permissions_create' },
  })
  .delete('/users/permissions', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['users'], operationId: 'users_permissions_bulk_delete' },
  })
  .patch('/users/permissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableObjectPermission',
    response: { 200: 'ObjectPermission' },
    detail: { tags: ['users'], operationId: 'users_permissions_bulk_partial_update' },
  })
  .get('/users/permissions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_permissions_readParams,
    response: { 200: 'ObjectPermission' },
    detail: { tags: ['users'], operationId: 'users_permissions_read' },
  })
  .put('/users/permissions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_permissions_updateParams,
    body: 'WritableObjectPermission',
    response: { 200: 'ObjectPermission' },
    detail: { tags: ['users'], operationId: 'users_permissions_update' },
  })
  .delete('/users/permissions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_permissions_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['users'], operationId: 'users_permissions_delete' },
  })
  .patch('/users/permissions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_permissions_partial_updateParams,
    body: 'WritableObjectPermission',
    response: { 200: 'ObjectPermission' },
    detail: { tags: ['users'], operationId: 'users_permissions_partial_update' },
  })
  .get('/users/tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.users_tokens_listQuery,
    response: { 200: UsersModel.users_tokens_listResponse200 },
    detail: { tags: ['users'], operationId: 'users_tokens_list' },
  })
  .put('/users/tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableToken',
    response: { 200: 'Token' },
    detail: { tags: ['users'], operationId: 'users_tokens_bulk_update' },
  })
  .post('/users/tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableToken',
    response: { 201: 'Token' },
    detail: { tags: ['users'], operationId: 'users_tokens_create' },
  })
  .delete('/users/tokens', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['users'], operationId: 'users_tokens_bulk_delete' },
  })
  .patch('/users/tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableToken',
    response: { 200: 'Token' },
    detail: { tags: ['users'], operationId: 'users_tokens_bulk_partial_update' },
  })
  .post('/users/tokens/provision', () => { throw new Error('Not implemented') }, {
    response: { 201: t.Void() },
    detail: {
      tags: ['users'],
      description: 'Non-authenticated REST API endpoint via which a user may create a Token.',
      operationId: 'users_tokens_provision_create',
    },
  })
  .get('/users/tokens/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_tokens_readParams,
    response: { 200: 'Token' },
    detail: { tags: ['users'], operationId: 'users_tokens_read' },
  })
  .put('/users/tokens/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_tokens_updateParams,
    body: 'WritableToken',
    response: { 200: 'Token' },
    detail: { tags: ['users'], operationId: 'users_tokens_update' },
  })
  .delete('/users/tokens/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_tokens_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['users'], operationId: 'users_tokens_delete' },
  })
  .patch('/users/tokens/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_tokens_partial_updateParams,
    body: 'WritableToken',
    response: { 200: 'Token' },
    detail: { tags: ['users'], operationId: 'users_tokens_partial_update' },
  })
  .get('/users/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.users_users_listQuery,
    response: { 200: UsersModel.users_users_listResponse200 },
    detail: { tags: ['users'], operationId: 'users_users_list' },
  })
  .put('/users/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableUser',
    response: { 200: 'User' },
    detail: { tags: ['users'], operationId: 'users_users_bulk_update' },
  })
  .post('/users/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableUser',
    response: { 201: 'User' },
    detail: { tags: ['users'], operationId: 'users_users_create' },
  })
  .delete('/users/users', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['users'], operationId: 'users_users_bulk_delete' },
  })
  .patch('/users/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableUser',
    response: { 200: 'User' },
    detail: { tags: ['users'], operationId: 'users_users_bulk_partial_update' },
  })
  .get('/users/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_users_readParams,
    response: { 200: 'User' },
    detail: { tags: ['users'], operationId: 'users_users_read' },
  })
  .put('/users/users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_users_updateParams,
    body: 'WritableUser',
    response: { 200: 'User' },
    detail: { tags: ['users'], operationId: 'users_users_update' },
  })
  .delete('/users/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_users_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['users'], operationId: 'users_users_delete' },
  })
  .patch('/users/users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_users_partial_updateParams,
    body: 'WritableUser',
    response: { 200: 'User' },
    detail: { tags: ['users'], operationId: 'users_users_partial_update' },
  })
