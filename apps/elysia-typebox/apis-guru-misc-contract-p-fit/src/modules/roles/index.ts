import { Elysia, t } from 'elysia'
import {
  PermissionsModelSchema,
  RoleModelGetSchema,
  RoleModelPatchSchema,
  RoleModelPostSchema,
} from '../../components/schemas'
import { RolesModel } from './model'

export const roles = new Elysia()
  .model({
    PermissionsModel: PermissionsModelSchema,
    RoleModelGet: RoleModelGetSchema,
    RoleModelPatch: RoleModelPatchSchema,
    RoleModelPost: RoleModelPostSchema,
  })
  .get('/roles', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: RolesModel.get_roles_resourceHeaders,
    response: { 200: RolesModel.get_roles_resourceResponse200 },
    detail: {
      tags: ['roles'],
      summary: 'Get all roles',
      description: 'Return the list of roles',
      operationId: 'get_roles_resource',
    },
  })
  .post('/roles', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RolesModel.post_roles_resourceHeaders,
    body: 'RoleModelPost',
    response: { 201: 'RoleModelGet', 403: t.Void(), 405: t.Void() },
    detail: {
      tags: ['roles'],
      summary: 'Create role',
      description: 'Create a new role\n\n**Permission required:** edit_users',
      operationId: 'post_roles_resource',
    },
  })
  .get('/roles/:role_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RolesModel.get_role_resourceParams,
    headers: RolesModel.get_role_resourceHeaders,
    response: { 200: 'RoleModelGet', 404: t.Void() },
    detail: {
      tags: ['roles'],
      summary: 'Get role',
      description: 'Return role attributes',
      operationId: 'get_role_resource',
    },
  })
  .delete('/roles/:role_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesModel.delete_role_resourceParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['roles'],
      summary: 'Delete a role',
      description:
        'Delete the given role.\n\n**WARNING** This will completely remove the role, this is not recoverable\n\n**Permission required:** edit_users',
      operationId: 'delete_role_resource',
    },
  })
  .patch('/roles/:role_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RolesModel.patch_role_resourceParams,
    headers: RolesModel.patch_role_resourceHeaders,
    body: 'RoleModelPatch',
    response: { 200: 'RoleModelGet', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['roles'],
      summary: 'Update role',
      description:
        'Modify the role with the given arguments\n\n**Permission required:** edit_users',
      operationId: 'patch_role_resource',
    },
  })
