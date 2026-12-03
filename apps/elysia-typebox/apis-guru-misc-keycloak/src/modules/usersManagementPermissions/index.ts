import { Elysia } from 'elysia'
import { ManagementPermissionReferenceSchema } from '../../components/schemas'
import { UsersManagementPermissionsModel } from './model'

export const usersManagementPermissions = new Elysia()
  .model({ ManagementPermissionReference: ManagementPermissionReferenceSchema })
  .get('/:realm/users-management-permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersManagementPermissionsModel.getByRealmUsersManagementPermissionsParams,
    response: { '2XX': 'ManagementPermissionReference' },
    detail: { tags: ['Realms Admin'], operationId: 'getByRealmUsersManagementPermissions' },
  })
  .put('/:realm/users-management-permissions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersManagementPermissionsModel.putByRealmUsersManagementPermissionsParams,
    body: 'ManagementPermissionReference',
    response: { '2XX': 'ManagementPermissionReference' },
    detail: { tags: ['Realms Admin'], operationId: 'putByRealmUsersManagementPermissions' },
  })
