import { Elysia, t } from 'elysia'
import {
  AuthenticatedUserCreateSchema,
  AuthenticatedUserUpdateSchema,
  LocationSchema,
  LocationTypeEnumSchema,
  NestedAddressSchema,
  OnDutySchema,
  PatchedAuthenticatedUserUpdateSchema,
  UserActivationSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    AuthenticatedUserCreate: AuthenticatedUserCreateSchema,
    AuthenticatedUserUpdate: AuthenticatedUserUpdateSchema,
    Location: LocationSchema,
    LocationTypeEnum: LocationTypeEnumSchema,
    NestedAddress: NestedAddressSchema,
    OnDuty: OnDutySchema,
    PatchedAuthenticatedUserUpdate: PatchedAuthenticatedUserUpdateSchema,
    UserActivation: UserActivationSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.users_listQuery,
    response: { 200: t.Void() },
    detail: { tags: ['users'], operationId: 'users_list', security: [{ tokenAuth: [] }] },
  })
  .post('/users', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UsersModel.users_createQuery,
    body: 'AuthenticatedUserCreate',
    response: { 200: t.Void() },
    detail: { tags: ['users'], operationId: 'users_create', security: [{ tokenAuth: [] }] },
  })
  .get('/users/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_retrieveParams,
    query: UsersModel.users_retrieveQuery,
    response: { 200: t.Void() },
    detail: { tags: ['users'], operationId: 'users_retrieve', security: [{ tokenAuth: [] }] },
  })
  .put('/users/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_updateParams,
    query: UsersModel.users_updateQuery,
    body: 'AuthenticatedUserUpdate',
    response: { 200: t.Void() },
    detail: { tags: ['users'], operationId: 'users_update', security: [{ tokenAuth: [] }] },
  })
  .delete('/users/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_destroyParams,
    query: UsersModel.users_destroyQuery,
    response: { 200: t.Void() },
    detail: { tags: ['users'], operationId: 'users_destroy', security: [{ tokenAuth: [] }] },
  })
  .patch('/users/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_partial_updateParams,
    query: UsersModel.users_partial_updateQuery,
    body: 'PatchedAuthenticatedUserUpdate',
    response: { 200: t.Void() },
    detail: { tags: ['users'], operationId: 'users_partial_update', security: [{ tokenAuth: [] }] },
  })
  .post('/users/:id/activate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_activate_createParams,
    query: UsersModel.users_activate_createQuery,
    body: 'UserActivation',
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      operationId: 'users_activate_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/users/:id/on_duty', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_on_duty_retrieveParams,
    query: UsersModel.users_on_duty_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      operationId: 'users_on_duty_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .put('/users/:id/on_duty', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_on_duty_updateParams,
    query: UsersModel.users_on_duty_updateQuery,
    body: 'OnDuty',
    response: { 200: t.Void() },
    detail: { tags: ['users'], operationId: 'users_on_duty_update', security: [{ tokenAuth: [] }] },
  })
  .delete('/users/:id/on_duty', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.users_on_duty_destroyParams,
    query: UsersModel.users_on_duty_destroyQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      operationId: 'users_on_duty_destroy',
      security: [{ tokenAuth: [] }],
    },
  })
