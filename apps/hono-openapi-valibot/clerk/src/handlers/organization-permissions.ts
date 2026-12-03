import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        query: v.optional(v.string()),
        order_by: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
      v.object({
        name: v.pipe(v.string(), v.description('The name of the permission.')),
        key: v.pipe(
          v.string(),
          v.description(
            'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores, for example "org:billing:manage" or "org:team:read". Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the permission.')),
        ),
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
    validator('param', v.object({ permission_id: v.string() })),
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
    validator('param', v.object({ permission_id: v.string() })),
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
    validator('param', v.object({ permission_id: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('The name of the permission.')),
          key: v.pipe(
            v.string(),
            v.description(
              'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores. Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
            ),
          ),
          description: v.pipe(v.string(), v.description('A description of the permission.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
