import { Elysia, t } from 'elysia'
import { ClientRoleSchema, PatchedClientRoleSchema } from '../../components/schemas'
import { ClientRolesModel } from './model'

export const clientRoles = new Elysia()
  .model({ ClientRole: ClientRoleSchema, PatchedClientRole: PatchedClientRoleSchema })
  .get('/client_roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClientRolesModel.client_roles_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['client_roles'],
      operationId: 'client_roles_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/client_roles', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ClientRolesModel.client_roles_createQuery,
    body: 'ClientRole',
    response: { 201: t.Void() },
    detail: {
      tags: ['client_roles'],
      operationId: 'client_roles_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/client_roles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClientRolesModel.client_roles_retrieveParams,
    query: ClientRolesModel.client_roles_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['client_roles'],
      operationId: 'client_roles_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .put('/client_roles/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ClientRolesModel.client_roles_updateParams,
    query: ClientRolesModel.client_roles_updateQuery,
    body: 'ClientRole',
    response: { 200: t.Void() },
    detail: {
      tags: ['client_roles'],
      operationId: 'client_roles_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .patch('/client_roles/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ClientRolesModel.client_roles_partial_updateParams,
    query: ClientRolesModel.client_roles_partial_updateQuery,
    body: 'PatchedClientRole',
    response: { 200: t.Void() },
    detail: {
      tags: ['client_roles'],
      operationId: 'client_roles_partial_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/client_roles/:id/notify', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ClientRolesModel.client_roles_notify_createParams,
    query: ClientRolesModel.client_roles_notify_createQuery,
    body: 'ClientRole',
    response: { 200: t.Void() },
    detail: {
      tags: ['client_roles'],
      operationId: 'client_roles_notify_create',
      security: [{ tokenAuth: [] }],
    },
  })
