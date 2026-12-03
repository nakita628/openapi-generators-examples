import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.strictObject({
        name: z.string().meta({ description: 'The name of the new role set' }),
        key: z
          .string()
          .meta({
            description:
              "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.\nIf not provided, a key will be generated from the name.",
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Optional description for the role set' })
          .exactOptional(),
        default_role_key: z
          .string()
          .meta({
            description:
              'The key of the role to use as the default role for new organization members.\nMust be one of the roles in the `roles` array.',
          }),
        creator_role_key: z
          .string()
          .meta({
            description:
              'The key of the role to assign to organization creators.\nMust be one of the roles in the `roles` array.',
          }),
        type: z
          .enum(['initial', 'custom'])
          .meta({
            description:
              'The type of the role set. "initial" role sets are the default for new organizations.\nOnly one role set can be "initial" per instance.',
          })
          .exactOptional(),
        roles: z
          .array(z.string())
          .meta({
            description:
              'Array of role keys to include in the role set.\nMust contain at least one role and no more than 10 roles.',
          }),
      }),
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
    validator('param', z.object({ role_set_key_or_id: z.string() })),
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
    validator('param', z.object({ role_set_key_or_id: z.string() })),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The new name for the role set' })
          .exactOptional(),
        key: z
          .string()
          .nullable()
          .meta({
            description:
              "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.",
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Optional description for the role set' })
          .exactOptional(),
        type: z
          .literal('initial')
          .nullable()
          .meta({
            description:
              'Set to "initial" to make this the default role set for new organizations.\nOnly one role set can be "initial" per instance; setting this will change any existing initial role set to "custom".',
          })
          .exactOptional(),
        default_role_key: z
          .string()
          .nullable()
          .meta({
            description:
              'The key of the role to use as the default role for new organization members.\nMust be an existing role in the role set.',
          })
          .exactOptional(),
        creator_role_key: z
          .string()
          .nullable()
          .meta({
            description:
              'The key of the role to assign to organization creators.\nMust be an existing role in the role set.',
          })
          .exactOptional(),
      }),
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
    validator('param', z.object({ role_set_key_or_id: z.string() })),
    validator(
      'json',
      z.object({
        dest_role_set_key: z.string().meta({ description: 'The key of the destination role set' }),
        reassignment_mappings: ReassignmentMappingsSchema.meta({
          description:
            'Mappings from source role keys to destination role keys.\nRequired if members have roles that need to be reassigned.',
        }).exactOptional(),
      }),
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
    validator('param', z.object({ role_set_key_or_id: z.string() })),
    validator(
      'json',
      z.object({
        role_keys: z
          .array(z.string())
          .meta({
            description:
              'Array of role keys to add to the role set.\nMust contain at least one role and no more than 10 roles.',
          }),
        default_role_key: z
          .string()
          .meta({
            description: 'Optionally update the default role to one of the newly added roles.',
          })
          .exactOptional(),
        creator_role_key: z
          .string()
          .meta({
            description: 'Optionally update the creator role to one of the newly added roles.',
          })
          .exactOptional(),
      }),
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
    validator('param', z.object({ role_set_key_or_id: z.string() })),
    validator(
      'json',
      z.object({
        role_key: z
          .string()
          .meta({ description: 'The key of the role to remove from the role set' }),
        to_role_key: z.string().meta({ description: 'The key of the role to reassign members to' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
