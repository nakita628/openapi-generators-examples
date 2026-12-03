import { Elysia, t } from 'elysia'
import { ErrorSchema, MetadataSchema, RolesSchema } from '../../components/schemas'
import { RolesModel } from './model'

export const roles = new Elysia()
  .model({ Error: ErrorSchema, Metadata: MetadataSchema, Roles: RolesSchema })
  .get('/roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: RolesModel.getRolesQuery,
    response: {
      200: RolesModel.getRolesResponse200,
      401: RolesModel.getRolesResponse401,
      404: RolesModel.getRolesResponse404,
    },
    detail: {
      tags: ['Roles'],
      summary: 'List Roles',
      description: 'List the roles.',
      operationId: 'getRoles',
    },
  })
  .post('/roles', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RolesModel.createRoleQuery,
    body: RolesModel.createRoleBody,
    response: {
      200: RolesModel.createRoleResponse200,
      401: RolesModel.createRoleResponse401,
      404: RolesModel.createRoleResponse404,
    },
    detail: {
      tags: ['Roles'],
      summary: 'Create a Role',
      description: 'Create a new role.',
      operationId: 'createRole',
    },
  })
  .delete('/roles', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: RolesModel.deleteRolesResponse401 },
    detail: {
      tags: ['Roles'],
      summary: 'Delete Multiple Roles',
      description: 'Delete multiple existing roles.',
      operationId: 'deleteRoles',
    },
  })
  .patch('/roles', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RolesModel.updateRolesQuery,
    body: RolesModel.updateRolesBody,
    response: { 200: RolesModel.updateRolesResponse200, 401: RolesModel.updateRolesResponse401 },
    detail: {
      tags: ['Roles'],
      summary: 'Update Multiple Roles',
      description: 'Update multiple roles at the same time.',
      operationId: 'updateRoles',
    },
  })
  .get('/roles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RolesModel.getRoleParams,
    query: RolesModel.getRoleQuery,
    response: {
      200: RolesModel.getRoleResponse200,
      401: RolesModel.getRoleResponse401,
      404: RolesModel.getRoleResponse404,
    },
    detail: {
      tags: ['Roles'],
      summary: 'Retrieve a Role',
      description: 'Retrieve a single role by unique identifier.',
      operationId: 'getRole',
    },
  })
  .delete('/roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesModel.deleteRoleParams,
    response: {
      200: t.Void(),
      401: RolesModel.deleteRoleResponse401,
      404: RolesModel.deleteRoleResponse404,
    },
    detail: {
      tags: ['Roles'],
      summary: 'Delete a Role',
      description: 'Delete an existing role',
      operationId: 'deleteRole',
    },
  })
  .patch('/roles/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RolesModel.updateRoleParams,
    query: RolesModel.updateRoleQuery,
    body: RolesModel.updateRoleBody,
    response: {
      200: RolesModel.updateRoleResponse200,
      401: RolesModel.updateRoleResponse401,
      404: RolesModel.updateRoleResponse404,
    },
    detail: {
      tags: ['Roles'],
      summary: 'Update a Role',
      description: 'Update an existing role',
      operationId: 'updateRole',
    },
  })
