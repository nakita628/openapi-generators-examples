import { Elysia, t } from 'elysia'
import {
  AccountRoleSchema,
  AccountRoleActivationSchema,
  AccountRoleStateEnumSchema,
  LocationSchema,
  LocationTypeEnumSchema,
  NestedAddressSchema,
  PatchedAccountRoleSchema,
  VehicleProfileEnumSchema,
} from '../../components/schemas'
import { AccountRolesModel } from './model'

export const accountRoles = new Elysia()
  .model({
    AccountRole: AccountRoleSchema,
    AccountRoleActivation: AccountRoleActivationSchema,
    AccountRoleStateEnum: AccountRoleStateEnumSchema,
    Location: LocationSchema,
    LocationTypeEnum: LocationTypeEnumSchema,
    NestedAddress: NestedAddressSchema,
    PatchedAccountRole: PatchedAccountRoleSchema,
    VehicleProfileEnum: VehicleProfileEnumSchema,
  })
  .get('/account_roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountRolesModel.account_roles_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['account_roles'],
      operationId: 'account_roles_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/account_roles', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AccountRolesModel.account_roles_createQuery,
    body: 'AccountRole',
    response: { 201: t.Void() },
    detail: {
      tags: ['account_roles'],
      operationId: 'account_roles_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/account_roles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountRolesModel.account_roles_retrieveParams,
    query: AccountRolesModel.account_roles_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['account_roles'],
      operationId: 'account_roles_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .put('/account_roles/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountRolesModel.account_roles_updateParams,
    query: AccountRolesModel.account_roles_updateQuery,
    body: 'AccountRole',
    response: { 200: t.Void() },
    detail: {
      tags: ['account_roles'],
      operationId: 'account_roles_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .delete('/account_roles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountRolesModel.account_roles_destroyParams,
    query: AccountRolesModel.account_roles_destroyQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['account_roles'],
      operationId: 'account_roles_destroy',
      security: [{ tokenAuth: [] }],
    },
  })
  .patch('/account_roles/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountRolesModel.account_roles_partial_updateParams,
    query: AccountRolesModel.account_roles_partial_updateQuery,
    body: 'PatchedAccountRole',
    response: { 200: t.Void() },
    detail: {
      tags: ['account_roles'],
      operationId: 'account_roles_partial_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/account_roles/:id/activate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountRolesModel.account_roles_activate_createParams,
    query: AccountRolesModel.account_roles_activate_createQuery,
    body: 'AccountRoleActivation',
    response: { 200: t.Void() },
    detail: {
      tags: ['account_roles'],
      operationId: 'account_roles_activate_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/account_roles/:id/notify', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountRolesModel.account_roles_notify_createParams,
    query: AccountRolesModel.account_roles_notify_createQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['account_roles'],
      operationId: 'account_roles_notify_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/account_roles/:id/token', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountRolesModel.account_roles_token_retrieveParams,
    query: AccountRolesModel.account_roles_token_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['account_roles'],
      operationId: 'account_roles_token_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
