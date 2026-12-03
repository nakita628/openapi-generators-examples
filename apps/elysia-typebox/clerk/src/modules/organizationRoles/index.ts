import { Elysia } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  DeletedObjectSchema,
  PermissionSchema,
  RoleSchema,
  RolesSchema,
} from '../../components/schemas'
import { OrganizationRolesModel } from './model'

export const organizationRoles = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    DeletedObject: DeletedObjectSchema,
    Permission: PermissionSchema,
    Role: RoleSchema,
    Roles: RolesSchema,
  })
  .get('/organization_roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrganizationRolesModel.ListOrganizationRolesQuery,
    response: {
      200: 'Roles',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Organization Roles'],
      summary: 'Get a list of organization roles',
      description:
        'This request returns the list of organization roles for the instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe organization roles are ordered by descending creation date.\nMost recent roles will be returned first.',
      operationId: 'ListOrganizationRoles',
    },
  })
  .post('/organization_roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: OrganizationRolesModel.CreateOrganizationRoleBody,
    response: {
      200: 'Role',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      402: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Organization Roles'],
      summary: 'Create an organization role',
      description:
        "Creates a new organization role with the given name and permissions for an instance.\nThe key must be unique for the instance and start with the 'org:' prefix, followed by lowercase alphanumeric characters and underscores only.\nYou can optionally provide a description for the role and specify whether it should be included in the initial role set.\nOrganization roles support permissions that can be assigned to control access within the organization.",
      operationId: 'CreateOrganizationRole',
    },
  })
  .get('/organization_roles/:organization_role_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationRolesModel.GetOrganizationRoleParams,
    response: { 200: 'Role', 401: 'ClerkErrors', 403: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['Organization Roles'],
      summary: 'Retrieve an organization role',
      description: 'Use this request to retrieve an existing organization role by its ID.',
      operationId: 'GetOrganizationRole',
    },
  })
  .delete('/organization_roles/:organization_role_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationRolesModel.DeleteOrganizationRoleParams,
    response: {
      200: 'DeletedObject',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Organization Roles'],
      summary: 'Delete an organization role',
      description:
        'Deletes the organization role.\nThe role cannot be deleted if it is currently used as the default creator role, domain default role, assigned to any members, or exists in any invitations.',
      operationId: 'DeleteOrganizationRole',
    },
  })
  .patch('/organization_roles/:organization_role_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationRolesModel.UpdateOrganizationRoleParams,
    body: OrganizationRolesModel.UpdateOrganizationRoleBody,
    response: {
      200: 'Role',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Organization Roles'],
      summary: 'Update an organization role',
      description:
        'Updates an existing organization role.\nYou can update the name, key, description, and permissions of the role.\nAll parameters are optional - you can update only the fields you want to change.\nIf the role is used as a creator role or domain default role, updating the key will cascade the update to the organization settings.',
      operationId: 'UpdateOrganizationRole',
    },
  })
  .post(
    '/organization_roles/:organization_role_id/permissions/:permission_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationRolesModel.AssignPermissionToOrganizationRoleParams,
      response: {
        200: 'Role',
        401: 'ClerkErrors',
        403: 'ClerkErrors',
        404: 'ClerkErrors',
        409: 'ClerkErrors',
      },
      detail: {
        tags: ['Organization Roles'],
        summary: 'Assign a permission to an organization role',
        description: 'Assigns a permission to an organization role',
        operationId: 'AssignPermissionToOrganizationRole',
      },
    },
  )
  .delete(
    '/organization_roles/:organization_role_id/permissions/:permission_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationRolesModel.RemovePermissionFromOrganizationRoleParams,
      response: {
        200: 'Role',
        401: 'ClerkErrors',
        403: 'ClerkErrors',
        404: 'ClerkErrors',
        422: 'ClerkErrors',
      },
      detail: {
        tags: ['Organization Roles'],
        summary: 'Remove a permission from an organization role',
        description: 'Removes a permission from an organization role',
        operationId: 'RemovePermissionFromOrganizationRole',
      },
    },
  )
