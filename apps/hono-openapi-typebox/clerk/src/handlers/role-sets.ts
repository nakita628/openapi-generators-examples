import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ReassignmentMappingsSchema,
  ClerkErrorsResponse,
  AuthenticationInvalidResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  AuthorizationInvalidResponse,
  DeletedObjectResponse,
  PaymentRequiredResponse,
  RoleSetsResponse,
  RoleSetResponse,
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

export const roleSetsHandler = new Hono()
  .get(
    '/role_sets',
    describeRoute({
      operationId: 'ListRoleSets',
      summary: 'Get a list of role sets',
      description:
        'Returns a list of role sets for the instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe role sets are ordered by descending creation date by default.',
      tags: ['Role Sets'],
      responses: {
        '200': RoleSetsResponse,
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
    '/role_sets',
    describeRoute({
      operationId: 'CreateRoleSet',
      summary: 'Create a role set',
      description:
        "Creates a new role set with the given name and roles.\nThe key must be unique for the instance and start with the 'role_set:' prefix, followed by lowercase alphanumeric characters and underscores only.\nYou must provide at least one role and specify a default role key and creator role key.",
      tags: ['Role Sets'],
      responses: {
        '200': RoleSetResponse,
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
            name: Type.String({ description: 'The name of the new role set' }),
            key: Type.Optional(
              Type.String({
                description:
                  "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.\nIf not provided, a key will be generated from the name.",
              }),
            ),
            description: Type.Optional(
              Type.Union([
                Type.String({ description: 'Optional description for the role set' }),
                Type.Null(),
              ]),
            ),
            default_role_key: Type.String({
              description:
                'The key of the role to use as the default role for new organization members.\nMust be one of the roles in the `roles` array.',
            }),
            creator_role_key: Type.String({
              description:
                'The key of the role to assign to organization creators.\nMust be one of the roles in the `roles` array.',
            }),
            type: Type.Optional(
              Type.Union([Type.Literal('initial'), Type.Literal('custom')], {
                description:
                  'The type of the role set. "initial" role sets are the default for new organizations.\nOnly one role set can be "initial" per instance.',
              }),
            ),
            roles: Type.Array(Type.String(), {
              description:
                'Array of role keys to include in the role set.\nMust contain at least one role and no more than 10 roles.',
            }),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/role_sets/:role_set_key_or_id',
    describeRoute({
      operationId: 'GetRoleSet',
      summary: 'Retrieve a role set',
      description: 'Retrieves an existing role set by its key or ID.',
      tags: ['Role Sets'],
      responses: {
        '200': RoleSetResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ role_set_key_or_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/role_sets/:role_set_key_or_id',
    describeRoute({
      operationId: 'UpdateRoleSet',
      summary: 'Update a role set',
      description:
        'Updates an existing role set.\nYou can update the name, key, description, type, default role, or creator role.\nAll parameters are optional - you can update only the fields you want to change.',
      tags: ['Role Sets'],
      responses: {
        '200': RoleSetResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ role_set_key_or_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.Union([
              Type.String({ description: 'The new name for the role set' }),
              Type.Null(),
            ]),
          ),
          key: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.",
              }),
              Type.Null(),
            ]),
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({ description: 'Optional description for the role set' }),
              Type.Null(),
            ]),
          ),
          type: Type.Optional(
            Type.Union([
              Type.Literal('initial', {
                description:
                  'Set to "initial" to make this the default role set for new organizations.\nOnly one role set can be "initial" per instance; setting this will change any existing initial role set to "custom".',
              }),
              Type.Null(),
            ]),
          ),
          default_role_key: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The key of the role to use as the default role for new organization members.\nMust be an existing role in the role set.',
              }),
              Type.Null(),
            ]),
          ),
          creator_role_key: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The key of the role to assign to organization creators.\nMust be an existing role in the role set.',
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
    '/role_sets/:role_set_key_or_id/replace',
    describeRoute({
      operationId: 'ReplaceRoleSet',
      summary: 'Replace a role set',
      description:
        'Replaces a role set with another role set. This is functionally equivalent to deleting\nthe role set but allows for atomic replacement with migration support.\nOrganizations using this role set will be migrated to the destination role set.',
      tags: ['Role Sets'],
      responses: {
        '200': DeletedObjectResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ role_set_key_or_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          dest_role_set_key: Type.String({ description: 'The key of the destination role set' }),
          reassignment_mappings: Type.Optional(ReassignmentMappingsSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/role_sets/:role_set_key_or_id/roles',
    describeRoute({
      operationId: 'AddRolesToRoleSet',
      summary: 'Add roles to a role set',
      description:
        'Adds one or more roles to an existing role set.\nYou can optionally update the default role or creator role when adding new roles.',
      tags: ['Role Sets'],
      responses: {
        '200': RoleSetResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ role_set_key_or_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          role_keys: Type.Array(Type.String(), {
            description:
              'Array of role keys to add to the role set.\nMust contain at least one role and no more than 10 roles.',
          }),
          default_role_key: Type.Optional(
            Type.String({
              description: 'Optionally update the default role to one of the newly added roles.',
            }),
          ),
          creator_role_key: Type.Optional(
            Type.String({
              description: 'Optionally update the creator role to one of the newly added roles.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/role_sets/:role_set_key_or_id/roles/replace',
    describeRoute({
      operationId: 'ReplaceRoleInRoleSet',
      summary: 'Replace a role in a role set',
      description:
        'Replaces a role in a role set with another role. This atomically removes\nthe source role and reassigns any members to the destination role.',
      tags: ['Role Sets'],
      responses: {
        '200': RoleSetResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ role_set_key_or_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          role_key: Type.String({ description: 'The key of the role to remove from the role set' }),
          to_role_key: Type.String({ description: 'The key of the role to reassign members to' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
