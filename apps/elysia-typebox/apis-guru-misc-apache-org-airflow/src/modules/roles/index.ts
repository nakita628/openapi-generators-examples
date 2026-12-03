import { Elysia, t } from 'elysia'
import {
  ActionSchema,
  ActionResourceSchema,
  CollectionInfoSchema,
  ErrorSchema,
  ResourceSchema,
  RoleSchema,
  RoleCollectionSchema,
} from '../../components/schemas'
import { RolesModel } from './model'

export const roles = new Elysia()
  .model({
    Action: ActionSchema,
    ActionResource: ActionResourceSchema,
    CollectionInfo: CollectionInfoSchema,
    Error: ErrorSchema,
    Resource: ResourceSchema,
    Role: RoleSchema,
    RoleCollection: RoleCollectionSchema,
  })
  .get('/roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: RolesModel.get_rolesQuery,
    response: { 200: 'RoleCollection', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Role'],
      summary: 'List roles',
      description: 'Get a list of roles.\n\n*New in version 2.1.0*\n',
      operationId: 'get_roles',
    },
  })
  .post('/roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Role',
    response: { 200: 'Role', 400: 'Error', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Role'],
      summary: 'Create a role',
      description: 'Create a new role.\n\n*New in version 2.1.0*\n',
      operationId: 'post_role',
    },
  })
  .get('/roles/:role_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesModel.get_roleParams,
    response: { 200: 'Role', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Role'],
      summary: 'Get a role',
      description: 'Get a role.\n\n*New in version 2.1.0*\n',
      operationId: 'get_role',
    },
  })
  .delete('/roles/:role_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesModel.delete_roleParams,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Role'],
      summary: 'Delete a role',
      description: 'Delete a role.\n\n*New in version 2.1.0*\n',
      operationId: 'delete_role',
    },
  })
  .patch('/roles/:role_name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RolesModel.patch_roleParams,
    query: RolesModel.patch_roleQuery,
    body: 'Role',
    response: { 200: 'Role', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Role'],
      summary: 'Update a role',
      description: 'Update a role.\n\n*New in version 2.1.0*\n',
      operationId: 'patch_role',
    },
  })
