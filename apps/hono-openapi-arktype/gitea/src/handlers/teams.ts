import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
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
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        username: 'string',
      }),
    ),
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
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        username: 'string',
      }),
    ),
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
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        username: 'string',
      }),
    ),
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
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        org: 'string',
        repo: 'string',
      }),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        org: 'string',
        repo: 'string',
      }),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        org: 'string',
        repo: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
