import { Elysia, t } from 'elysia'
import { ErrorSchema, MetadataSchema, PermissionsSchema } from '../../components/schemas'
import { PermissionsModel } from './model'

export const permissions = new Elysia()
  .model({ Error: ErrorSchema, Metadata: MetadataSchema, Permissions: PermissionsSchema })
  .get('/permissions', ({ query }) => { throw new Error('Not implemented') }, {
    query: PermissionsModel.getPermissionsQuery,
    response: {
      200: PermissionsModel.getPermissionsResponse200,
      401: PermissionsModel.getPermissionsResponse401,
      404: PermissionsModel.getPermissionsResponse404,
    },
    detail: {
      tags: ['Permissions'],
      summary: 'List Permissions',
      description: 'List all permissions.',
      operationId: 'getPermissions',
    },
  })
  .post('/permissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: PermissionsModel.createPermissionBody,
    response: {
      200: PermissionsModel.createPermissionResponse200,
      401: PermissionsModel.createPermissionResponse401,
      404: PermissionsModel.createPermissionResponse404,
    },
    detail: {
      tags: ['Permissions'],
      summary: 'Create a Permission',
      description: 'Create a new permission.',
      operationId: 'createPermission',
    },
  })
  .delete('/permissions', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: PermissionsModel.deletePermissionsResponse401 },
    detail: {
      tags: ['Permissions'],
      summary: 'Delete Multiple Permissions',
      description: 'Delete multiple existing permissions.',
      operationId: 'deletePermissions',
    },
  })
  .patch('/permissions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: PermissionsModel.updatePermissionsQuery,
    body: PermissionsModel.updatePermissionsBody,
    response: {
      200: PermissionsModel.updatePermissionsResponse200,
      401: PermissionsModel.updatePermissionsResponse401,
    },
    detail: {
      tags: ['Permissions'],
      summary: 'Update Multiple Permissions',
      description: 'Update multiple permissions at the same time.',
      operationId: 'updatePermissions',
    },
  })
  .get('/permissions/me', () => { throw new Error('Not implemented') }, {
    response: {
      200: PermissionsModel.getMyPermissionsResponse200,
      401: PermissionsModel.getMyPermissionsResponse401,
      404: PermissionsModel.getMyPermissionsResponse404,
    },
    detail: {
      tags: ['Permissions'],
      summary: 'List My Permissions',
      description: 'List the permissions that apply to the current user.',
      operationId: 'getMyPermissions',
    },
  })
  .get('/permissions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PermissionsModel.getPermissionParams,
    query: PermissionsModel.getPermissionQuery,
    response: {
      200: PermissionsModel.getPermissionResponse200,
      401: PermissionsModel.getPermissionResponse401,
      404: PermissionsModel.getPermissionResponse404,
    },
    detail: {
      tags: ['Permissions'],
      summary: 'Retrieve a Permission',
      description: 'Retrieve a single permissions object by unique identifier.',
      operationId: 'getPermission',
    },
  })
  .delete('/permissions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PermissionsModel.deletePermissionParams,
    response: {
      200: t.Void(),
      401: PermissionsModel.deletePermissionResponse401,
      404: PermissionsModel.deletePermissionResponse404,
    },
    detail: {
      tags: ['Permissions'],
      summary: 'Delete a Permission',
      description: 'Delete an existing permission',
      operationId: 'deletePermission',
    },
  })
  .patch('/permissions/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PermissionsModel.updatePermissionParams,
    query: PermissionsModel.updatePermissionQuery,
    body: PermissionsModel.updatePermissionBody,
    response: {
      200: PermissionsModel.updatePermissionResponse200,
      401: PermissionsModel.updatePermissionResponse401,
      404: PermissionsModel.updatePermissionResponse404,
    },
    detail: {
      tags: ['Permissions'],
      summary: 'Update a Permission',
      description: 'Update an existing permission',
      operationId: 'updatePermission',
    },
  })
