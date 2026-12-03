import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        query: z.string().exactOptional(),
        order_by: z.string().default('-created_at').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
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
      z.strictObject({
        name: z.string().meta({ description: 'The name of the new organization role' }),
        key: z
          .string()
          .meta({
            description:
              "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
          }),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Optional description for the role' })
          .exactOptional(),
        permissions: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Array of permission IDs to assign to the role' })
          .exactOptional(),
        include_in_initial_role_set: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether this role should be included in the initial role set' })
          .exactOptional(),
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
    validator('param', z.object({ organization_role_id: z.string() })),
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
    validator('param', z.object({ organization_role_id: z.string() })),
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
    validator('param', z.object({ organization_role_id: z.string() })),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The new name for the organization role' })
          .exactOptional(),
        key: z
          .string()
          .nullable()
          .meta({
            description:
              "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Optional description for the role' })
          .exactOptional(),
        permissions: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Array of permission IDs to assign to the role. If provided, this will replace the existing permissions.',
          })
          .exactOptional(),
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
    validator('param', z.object({ organization_role_id: z.string(), permission_id: z.string() })),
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
    validator('param', z.object({ organization_role_id: z.string(), permission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
