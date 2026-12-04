import { Elysia } from 'elysia'
import { ApiResponseSchema, RoleSchema } from '../../components/schemas'
import { RolesModel } from './model'

export const roles = new Elysia()
  .model({ ApiResponse: ApiResponseSchema, Role: RoleSchema })
  .get('/roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: RolesModel.get_rolesQuery,
    response: {
      200: RolesModel.get_rolesResponse200,
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['roles'],
      summary: 'Get roles',
      description: 'Returns an array with one or more roles',
      operationId: 'get_roles',
    },
  })
  .post('/roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Role',
    response: {
      201: 'Role',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['roles'],
      summary: 'Add role',
      description: 'Adds a new role',
      operationId: 'add_role',
    },
  })
  .get('/roles/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesModel.get_role_by_nameParams,
    response: {
      200: 'Role',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['roles'],
      summary: 'Find roles by name',
      description: 'Returns the role with the given name if it exists.',
      operationId: 'get_role_by_name',
    },
  })
  .put('/roles/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RolesModel.update_roleParams,
    body: 'Role',
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['roles'],
      summary: 'Update role',
      description: 'Updates an existing role',
      operationId: 'update_role',
    },
  })
  .delete('/roles/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesModel.delete_roleParams,
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['roles'],
      summary: 'Delete role',
      description:
        'Deletes an existing role. A role referenced by users or admins cannot be deleted, remove the references first',
      operationId: 'delete_role',
    },
  })
