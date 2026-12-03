import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClerkErrorsResponse,
  AuthenticationInvalidResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  AuthorizationInvalidResponse,
  DeletedObjectResponse,
  PaymentRequiredResponse,
  PermissionsResponse,
  PermissionResponse,
} from '../components'

export const organizationPermissionsHandler = new Hono()
  .get(
    '/organization_permissions',
    describeRoute({
      operationId: 'ListOrganizationPermissions',
      summary: 'Get a list of all organization permissions',
      description: 'Retrieves all organization permissions for the given instance.',
      tags: ['Organization Permissions'],
      responses: {
        '200': PermissionsResponse,
        '401': AuthenticationInvalidResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        order_by: z.string().exactOptional(),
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
    '/organization_permissions',
    describeRoute({
      operationId: 'CreateOrganizationPermission',
      summary: 'Create a new organization permission',
      description: 'Creates a new organization permission for the given instance.',
      tags: ['Organization Permissions'],
      responses: {
        '200': PermissionResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '402': PaymentRequiredResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'The name of the permission.' }),
        key: z
          .string()
          .meta({
            description:
              'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores, for example "org:billing:manage" or "org:team:read". Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
          }),
        description: z
          .string()
          .meta({ description: 'A description of the permission.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization_permissions/:permission_id',
    describeRoute({
      operationId: 'GetOrganizationPermission',
      summary: 'Get an organization permission',
      description: 'Retrieves the details of an organization permission.',
      tags: ['Organization Permissions'],
      responses: {
        '200': PermissionResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', z.object({ permission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization_permissions/:permission_id',
    describeRoute({
      operationId: 'DeleteOrganizationPermission',
      summary: 'Delete an organization permission',
      description: 'Deletes an organization permission.\nSystem permissions cannot be deleted.',
      tags: ['Organization Permissions'],
      responses: {
        '200': DeletedObjectResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', z.object({ permission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization_permissions/:permission_id',
    describeRoute({
      operationId: 'UpdateOrganizationPermission',
      summary: 'Update an organization permission',
      description:
        'Updates the properties of an existing organization permission.\nSystem permissions cannot be updated.',
      tags: ['Organization Permissions'],
      responses: {
        '200': PermissionResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', z.object({ permission_id: z.string() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'The name of the permission.' }).exactOptional(),
        key: z
          .string()
          .meta({
            description:
              'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores. Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the permission.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
