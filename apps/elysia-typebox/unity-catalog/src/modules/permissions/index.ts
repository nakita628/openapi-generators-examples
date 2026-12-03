import { Elysia } from 'elysia'
import {
  PermissionsChangeSchema,
  PermissionsListSchema,
  PrivilegeSchema,
  PrivilegeAssignmentSchema,
  UpdatePermissionsSchema,
} from '../../components/schemas'
import { PermissionsModel } from './model'

export const permissions = new Elysia()
  .model({
    PermissionsChange: PermissionsChangeSchema,
    PermissionsList: PermissionsListSchema,
    Privilege: PrivilegeSchema,
    PrivilegeAssignment: PrivilegeAssignmentSchema,
    UpdatePermissions: UpdatePermissionsSchema,
  })
  .get('/permissions/:securable_type/:full_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PermissionsModel.getParams,
    query: PermissionsModel.getQuery,
    response: { 200: 'PermissionsList' },
    detail: {
      tags: ['Grants'],
      summary: 'Get permissions',
      description: 'Gets the permissions for a securable.\n',
      operationId: 'get',
    },
  })
  .patch('/permissions/:securable_type/:full_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PermissionsModel.updateParams,
    body: 'UpdatePermissions',
    response: { 200: 'PermissionsList' },
    detail: {
      tags: ['Grants'],
      summary: 'Update a permission',
      description: 'Updates the permissions for a securable.\n',
      operationId: 'update',
    },
  })
