import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String()),
          order_by: Type.Optional(Type.String({ default: '-created_at' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.String({ description: 'The name of the new organization role' }),
            key: Type.String({
              description:
                "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
            }),
            description: Type.Optional(
              Type.Union([
                Type.String({ description: 'Optional description for the role' }),
                Type.Null(),
              ]),
            ),
            permissions: Type.Optional(
              Type.Union([
                Type.Array(Type.String(), {
                  description: 'Array of permission IDs to assign to the role',
                }),
                Type.Null(),
              ]),
            ),
            include_in_initial_role_set: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: 'Whether this role should be included in the initial role set',
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ organization_role_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ organization_role_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ organization_role_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.Union([
              Type.String({ description: 'The new name for the organization role' }),
              Type.Null(),
            ]),
          ),
          key: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
              }),
              Type.Null(),
            ]),
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({ description: 'Optional description for the role' }),
              Type.Null(),
            ]),
          ),
          permissions: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description:
                  'Array of permission IDs to assign to the role. If provided, this will replace the existing permissions.',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organization_role_id: Type.String(), permission_id: Type.String() }),
      ),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organization_role_id: Type.String(), permission_id: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
