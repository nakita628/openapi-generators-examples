import { Elysia } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  DeletedObjectSchema,
  PermissionSchema,
  PermissionsSchema,
} from '../../components/schemas'
import { OrganizationPermissionsModel } from './model'

export const organizationPermissions = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    DeletedObject: DeletedObjectSchema,
    Permission: PermissionSchema,
    Permissions: PermissionsSchema,
  })
  .get('/organization_permissions', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrganizationPermissionsModel.ListOrganizationPermissionsQuery,
    response: { 200: 'Permissions', 401: 'ClerkErrors', 422: 'ClerkErrors' },
    detail: {
      tags: ['Organization Permissions'],
      summary: 'Get a list of all organization permissions',
      description: 'Retrieves all organization permissions for the given instance.',
      operationId: 'ListOrganizationPermissions',
    },
  })
  .post('/organization_permissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: OrganizationPermissionsModel.CreateOrganizationPermissionBody,
    response: {
      200: 'Permission',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      402: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Organization Permissions'],
      summary: 'Create a new organization permission',
      description: 'Creates a new organization permission for the given instance.',
      operationId: 'CreateOrganizationPermission',
    },
  })
  .get('/organization_permissions/:permission_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationPermissionsModel.GetOrganizationPermissionParams,
    response: { 200: 'Permission', 401: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['Organization Permissions'],
      summary: 'Get an organization permission',
      description: 'Retrieves the details of an organization permission.',
      operationId: 'GetOrganizationPermission',
    },
  })
  .delete('/organization_permissions/:permission_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationPermissionsModel.DeleteOrganizationPermissionParams,
    response: { 200: 'DeletedObject', 401: 'ClerkErrors', 403: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['Organization Permissions'],
      summary: 'Delete an organization permission',
      description: 'Deletes an organization permission.\nSystem permissions cannot be deleted.',
      operationId: 'DeleteOrganizationPermission',
    },
  })
  .patch('/organization_permissions/:permission_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationPermissionsModel.UpdateOrganizationPermissionParams,
    body: OrganizationPermissionsModel.UpdateOrganizationPermissionBody,
    response: {
      200: 'Permission',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Organization Permissions'],
      summary: 'Update an organization permission',
      description:
        'Updates the properties of an existing organization permission.\nSystem permissions cannot be updated.',
      operationId: 'UpdateOrganizationPermission',
    },
  })
