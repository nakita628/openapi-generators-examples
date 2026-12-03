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
  DeletedObjectResponse,
  PaymentRequiredResponse,
  PermissionsResponse,
  PermissionResponse,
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
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String()),
          order_by: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'The name of the permission.' }),
          key: Type.String({
            description:
              'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores, for example "org:billing:manage" or "org:team:read". Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
          }),
          description: Type.Optional(
            Type.String({ description: 'A description of the permission.' }),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ permission_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ permission_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ permission_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String({ description: 'The name of the permission.' })),
          key: Type.Optional(
            Type.String({
              description:
                'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores. Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
            }),
          ),
          description: Type.Optional(
            Type.String({ description: 'A description of the permission.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
