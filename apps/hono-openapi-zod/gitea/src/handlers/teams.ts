import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EditTeamOptionSchema,
  ActivityFeedsListResponse,
  RepositoryResponse,
  RepositoryListResponse,
  TeamResponse,
  UserResponse,
  UserListResponse,
  EmptyResponse,
  ErrorResponse,
} from '../components'

export const teamsHandler = new Hono()
  .get(
    '/teams/:id',
    describeRoute({
      operationId: 'orgGetTeam',
      responses: { '200': TeamResponse, default: ErrorResponse },
      summary: 'Get a team',
      tags: ['organization'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:id',
    describeRoute({
      operationId: 'orgDeleteTeam',
      responses: { '204': { description: 'team deleted' }, default: ErrorResponse },
      summary: 'Delete a team',
      tags: ['organization'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/teams/:id',
    describeRoute({
      operationId: 'orgEditTeam',
      responses: { '200': TeamResponse, default: ErrorResponse },
      summary: 'Edit a team',
      tags: ['organization'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', EditTeamOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:id/activities/feeds',
    describeRoute({
      operationId: 'orgListTeamActivityFeeds',
      responses: { '200': ActivityFeedsListResponse, default: ErrorResponse },
      summary: "List a team's activity feeds",
      tags: ['organization'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        date: z.iso.date().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:id/members',
    describeRoute({
      operationId: 'orgListTeamMembers',
      responses: { '200': UserListResponse, default: ErrorResponse },
      summary: "List a team's members",
      tags: ['organization'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:id/members/:username',
    describeRoute({
      operationId: 'orgListTeamMember',
      responses: { '200': UserResponse, default: ErrorResponse },
      summary: 'List a particular member of team',
      tags: ['organization'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:id/members/:username',
    describeRoute({
      operationId: 'orgAddTeamMember',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Add a team member',
      tags: ['organization'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:id/members/:username',
    describeRoute({
      operationId: 'orgRemoveTeamMember',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Remove a team member',
      tags: ['organization'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:id/repos',
    describeRoute({
      operationId: 'orgListTeamRepos',
      responses: { '200': RepositoryListResponse, default: ErrorResponse },
      summary: "List a team's repos",
      tags: ['organization'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:id/repos/:org/:repo',
    describeRoute({
      operationId: 'orgListTeamRepo',
      responses: { '200': RepositoryResponse, default: ErrorResponse },
      summary: 'List a particular repo of team',
      tags: ['organization'],
    }),
    validator(
      'param',
      z.object({ id: z.coerce.bigint().pipe(z.int64()), org: z.string(), repo: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:id/repos/:org/:repo',
    describeRoute({
      operationId: 'orgAddTeamRepository',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Add a repository to a team',
      tags: ['organization'],
    }),
    validator(
      'param',
      z.object({ id: z.coerce.bigint().pipe(z.int64()), org: z.string(), repo: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:id/repos/:org/:repo',
    describeRoute({
      description:
        'This does not delete the repository, it only removes the repository from the team.',
      operationId: 'orgRemoveTeamRepository',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Remove a repository from a team',
      tags: ['organization'],
    }),
    validator(
      'param',
      z.object({ id: z.coerce.bigint().pipe(z.int64()), org: z.string(), repo: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
