import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClerkErrorsResponse,
  AuthenticationInvalidResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  AuthorizationInvalidResponse,
  ConflictResponse,
  DeletedObjectResponse,
  PaymentRequiredResponse,
  RolesResponse,
  RoleResponse,
} from '../components'

export const organizationRolesHandler = new Hono()
  .get(
    '/organization_roles',
    describeRoute({
      operationId: 'ListOrganizationRoles',
      summary: 'Get a list of organization roles',
      description:
        'This request returns the list of organization roles for the instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe organization roles are ordered by descending creation date.\nMost recent roles will be returned first.',
      tags: ['Organization Roles'],
      responses: {
        '200': RolesResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'order_by?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization_roles',
    describeRoute({
      operationId: 'CreateOrganizationRole',
      summary: 'Create an organization role',
      description:
        "Creates a new organization role with the given name and permissions for an instance.\nThe key must be unique for the instance and start with the 'org:' prefix, followed by lowercase alphanumeric characters and underscores only.\nYou can optionally provide a description for the role and specify whether it should be included in the initial role set.\nOrganization roles support permissions that can be assigned to control access within the organization.",
      tags: ['Organization Roles'],
      responses: {
        '200': RoleResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '402': PaymentRequiredResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      type({
        name: type('string').describe('The name of the new organization role'),
        key: type('string').describe(
          "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
        ),
        'description?': type('string | null').describe('Optional description for the role'),
        'permissions?': type('string[] | null').describe(
          'Array of permission IDs to assign to the role',
        ),
        'include_in_initial_role_set?': type('boolean | null').describe(
          'Whether this role should be included in the initial role set',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization_roles/:organization_role_id',
    describeRoute({
      operationId: 'GetOrganizationRole',
      summary: 'Retrieve an organization role',
      description: 'Use this request to retrieve an existing organization role by its ID.',
      tags: ['Organization Roles'],
      responses: {
        '200': RoleResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', type({ organization_role_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization_roles/:organization_role_id',
    describeRoute({
      operationId: 'DeleteOrganizationRole',
      summary: 'Delete an organization role',
      description:
        'Deletes the organization role.\nThe role cannot be deleted if it is currently used as the default creator role, domain default role, assigned to any members, or exists in any invitations.',
      tags: ['Organization Roles'],
      responses: {
        '200': DeletedObjectResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', type({ organization_role_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization_roles/:organization_role_id',
    describeRoute({
      operationId: 'UpdateOrganizationRole',
      summary: 'Update an organization role',
      description:
        'Updates an existing organization role.\nYou can update the name, key, description, and permissions of the role.\nAll parameters are optional - you can update only the fields you want to change.\nIf the role is used as a creator role or domain default role, updating the key will cascade the update to the organization settings.',
      tags: ['Organization Roles'],
      responses: {
        '200': RoleResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', type({ organization_role_id: 'string' })),
    validator(
      'json',
      type({
        'name?': type('string | null').describe('The new name for the organization role'),
        'key?': type('string | null').describe(
          "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
        ),
        'description?': type('string | null').describe('Optional description for the role'),
        'permissions?': type('string[] | null').describe(
          'Array of permission IDs to assign to the role. If provided, this will replace the existing permissions.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization_roles/:organization_role_id/permissions/:permission_id',
    describeRoute({
      operationId: 'AssignPermissionToOrganizationRole',
      summary: 'Assign a permission to an organization role',
      description: 'Assigns a permission to an organization role',
      tags: ['Organization Roles'],
      responses: {
        '200': RoleResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '409': ConflictResponse,
      },
    }),
    validator('param', type({ organization_role_id: 'string', permission_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization_roles/:organization_role_id/permissions/:permission_id',
    describeRoute({
      operationId: 'RemovePermissionFromOrganizationRole',
      summary: 'Remove a permission from an organization role',
      description: 'Removes a permission from an organization role',
      tags: ['Organization Roles'],
      responses: {
        '200': RoleResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', type({ organization_role_id: 'string', permission_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
