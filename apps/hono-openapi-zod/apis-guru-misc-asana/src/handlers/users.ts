import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AsanaNamedResourceSchema,
  TeamCompactSchema,
  TeamMembershipCompactSchema,
  UserCompactSchema,
  UserResponseSchema,
  UserTaskListCompactSchema,
  WorkspaceMembershipCompactSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      description:
        'Returns the user records for all users in all workspaces and organizations accessible to the authenticated user. Accepts an optional workspace ID parameter.\nResults are sorted by user ID.',
      operationId: 'getUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(UserCompactSchema).exactOptional() })),
            },
          },
          description: 'Successfully retrieved the requested user records.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get multiple users',
      tags: ['Users'],
    }),
    validator(
      'query',
      z.object({
        workspace: z.string().exactOptional(),
        team: z.string().exactOptional(),
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_gid',
    describeRoute({
      description: 'Returns the full user record for the single user with the provided ID.',
      operationId: 'getUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: UserResponseSchema.exactOptional() })),
            },
          },
          description: 'Returns the user specified.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get a user',
      tags: ['Users'],
    }),
    validator('param', z.object({ user_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_gid/favorites',
    describeRoute({
      description:
        "Returns all of a user's favorites in the given workspace, of the given type.\nResults are given in order (The same order as Asana's sidebar).",
      operationId: 'getFavoritesForUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ data: z.array(AsanaNamedResourceSchema).exactOptional() }),
              ),
            },
          },
          description: "Returns the specified user's favorites.",
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: "Get a user's favorites",
      tags: ['Users'],
    }),
    validator('param', z.object({ user_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        resource_type: z
          .enum(['portfolio', 'project', 'tag', 'task', 'user', 'project_template'])
          .default('project'),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_gid/team_memberships',
    describeRoute({
      description: 'Returns the compact team membership records for the user.',
      operationId: 'getTeamMembershipsForUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ data: z.array(TeamMembershipCompactSchema).exactOptional() }),
              ),
            },
          },
          description: "Successfully retrieved the requested users's memberships.",
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get memberships from a user',
      tags: ['Team memberships'],
    }),
    validator('param', z.object({ user_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_gid/teams',
    describeRoute({
      description: 'Returns the compact records for all teams to which the given user is assigned.',
      operationId: 'getTeamsForUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(TeamCompactSchema).exactOptional() })),
            },
          },
          description:
            'Returns the team records for all teams in the organization or workspace to which the given user is assigned.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get teams for a user',
      tags: ['Teams'],
    }),
    validator('param', z.object({ user_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        organization: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_gid/user_task_list',
    describeRoute({
      description: "Returns the full record for a user's task list.",
      operationId: 'getUserTaskListForUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: UserTaskListCompactSchema.exactOptional() })),
            },
          },
          description: "Successfully retrieved the user's task list.",
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: "Get a user's task list",
      tags: ['User task lists'],
    }),
    validator('param', z.object({ user_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        workspace: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_gid/workspace_memberships',
    describeRoute({
      description: 'Returns the compact workspace membership records for the user.',
      operationId: 'getWorkspaceMembershipsForUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ data: z.array(WorkspaceMembershipCompactSchema).exactOptional() }),
              ),
            },
          },
          description: "Successfully retrieved the requested user's workspace memberships.",
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get workspace memberships for a user',
      tags: ['Workspace memberships'],
    }),
    validator('param', z.object({ user_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
