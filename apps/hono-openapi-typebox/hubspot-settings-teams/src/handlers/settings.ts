import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BatchInputTeamMemberAssignmentSchema,
  BatchResponseTeamMemberResponseSchema,
  CollectionResponseTeamMemberResponseForwardPagingSchema,
  CollectionResponseTeamResponseForwardPagingSchema,
  TeamCreateRequestSchema,
  TeamMemberAssignmentSchema,
  TeamMemberResponseSchema,
  TeamResponseSchema,
  TeamUpdateRequestSchema,
  ErrorResponse,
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

export const settingsHandler = new Hono()
  .get(
    '/settings/teams/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'List teams',
      description:
        "Retrieve a list of teams from your HubSpot account. This endpoint allows you to paginate through the teams using the 'limit' and 'after' query parameters. It is useful for obtaining an overview of all teams configured in the account.",
      operationId: 'get-/settings/teams/2026-09',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CollectionResponseTeamResponseForwardPagingSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['settings.users.teams.read'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
    '/settings/teams/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create Team',
      description:
        "Create a new team in your HubSpot account. This endpoint allows you to define the team's name, parent team, and members. The request body must include the team's name and members. Upon successful creation, the response will include the URL of the newly created team resource.",
      operationId: 'post-/settings/teams/2026-09',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TeamResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['settings.users.teams.write'] }],
    }),
    validator('json', toStandardSchemaV1(TeamCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/teams/2026-09/:teamId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve team',
      description:
        "Retrieve detailed information about a specific team in your HubSpot account using the team's unique identifier. This endpoint is useful for accessing the team's properties, such as its name and parent team ID, to manage or display team-related data.",
      operationId: 'get-/settings/teams/2026-09/{teamId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TeamResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['settings.users.teams.read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ teamId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/teams/2026-09/:teamId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete team',
      description:
        "Delete a specific team from your HubSpot account using the team's unique identifier. This operation will remove the team and its associated data. Ensure that you have the necessary permissions to perform this action.",
      operationId: 'delete-/settings/teams/2026-09/{teamId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['settings.users.teams.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ teamId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/teams/2026-09/:teamId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update team',
      description:
        "Update the details of a specific team in your HubSpot account. This endpoint allows you to modify the team's information, such as its name or parent team ID. Ensure that the teamId provided in the path is correct, as it identifies the team to be updated.",
      operationId: 'patch-/settings/teams/2026-09/{teamId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TeamResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['settings.users.teams.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ teamId: Type.String({ examples: [null] }) })),
    ),
    validator('json', toStandardSchemaV1(TeamUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/teams/2026-09/:teamId/members',
    describeRoute({
      tags: ['Basic'],
      summary: 'List members',
      description:
        "Retrieve a list of members for a specified team in your HubSpot account. This endpoint allows you to paginate through the team members using the 'limit' and 'after' query parameters. It is useful for managing and viewing team compositions and roles within your organization.",
      operationId: 'get-/settings/teams/2026-09/{teamId}/members',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CollectionResponseTeamMemberResponseForwardPagingSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['settings.users.teams.read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ teamId: Type.String({ examples: [null] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
    '/settings/teams/2026-09/:teamId/members',
    describeRoute({
      tags: ['Basic'],
      summary: 'Add Team Members',
      description:
        'Assign new members to a specific team in your HubSpot account. This endpoint allows you to add users to a team by specifying their user IDs and roles. It is useful for managing team compositions and ensuring the right users have access to team resources.',
      operationId: 'post-/settings/teams/2026-09/{teamId}/members',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TeamMemberResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['settings.users.teams.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ teamId: Type.String({ examples: [null] }) })),
    ),
    validator('json', toStandardSchemaV1(TeamMemberAssignmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/teams/2026-09/:teamId/members/batch',
    describeRoute({
      tags: ['Batch'],
      summary: 'Batch assign members',
      description:
        'Assign multiple members to a specific team in a single request. This endpoint allows for efficient management of team memberships by processing multiple assignments at once. It is useful for organizations looking to streamline their team management processes.',
      operationId: 'post-/settings/teams/2026-09/{teamId}/members/batch',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseTeamMemberResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['settings.users.teams.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ teamId: Type.String({ examples: [null] }) })),
    ),
    validator('json', toStandardSchemaV1(BatchInputTeamMemberAssignmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/teams/2026-09/:teamId/members/:userId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete member',
      description:
        'Remove a specific member from a team in your HubSpot account. This operation requires specifying both the team and user identifiers. It is useful for managing team compositions by removing users who no longer need access or association with a particular team.',
      operationId: 'delete-/settings/teams/2026-09/{teamId}/members/{userId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['settings.users.teams.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.String({ examples: [null] }),
          userId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('DEFAULT'), Type.Literal('EXTRA')], {
              examples: [null],
              default: 'DEFAULT',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
