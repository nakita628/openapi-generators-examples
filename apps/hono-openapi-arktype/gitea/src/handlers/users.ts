import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateAccessTokenOptionSchema,
  UserSchema,
  AccessTokenResponse,
  AccessTokenListResponse,
  ActivityFeedsListResponse,
  GPGKeyListResponse,
  OrganizationListResponse,
  OrganizationPermissionsResponse,
  ProjectListResponse,
  PublicKeyListResponse,
  RepositoryListResponse,
  UserResponse,
  UserHeatmapDataResponse,
  UserListResponse,
  EmptyResponse,
  ErrorResponse,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/search',
    describeRoute({
      operationId: 'userSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': type(UserSchema).array(), 'ok?': 'boolean' })),
            },
          },
          description: 'SearchResults of a successful search',
        },
      },
      summary: 'Search for users',
      tags: ['user'],
    }),
    validator(
      'query',
      type({
        'q?': 'string',
        'uid?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
    '/users/:username',
    describeRoute({
      operationId: 'userGet',
      responses: { '200': UserResponse, default: ErrorResponse },
      summary: 'Get a user',
      tags: ['user'],
    }),
    validator('param', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/activities/feeds',
    describeRoute({
      operationId: 'userListActivityFeeds',
      responses: { '200': ActivityFeedsListResponse, default: ErrorResponse },
      summary: "List a user's activity feeds",
      tags: ['user'],
    }),
    validator('param', type({ username: 'string' })),
    validator(
      'query',
      type({
        'only-performed-by?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    '/users/:username/followers',
    describeRoute({
      operationId: 'userListFollowers',
      responses: { '200': UserListResponse, default: ErrorResponse },
      summary: "List the given user's followers",
      tags: ['user'],
    }),
    validator('param', type({ username: 'string' })),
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
    '/users/:username/following',
    describeRoute({
      operationId: 'userListFollowing',
      responses: { '200': UserListResponse, default: ErrorResponse },
      summary: 'List the users that the given user is following',
      tags: ['user'],
    }),
    validator('param', type({ username: 'string' })),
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
    '/users/:username/following/:target',
    describeRoute({
      operationId: 'userCheckFollowing',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Check if one user is following another user',
      tags: ['user'],
    }),
    validator('param', type({ username: 'string', target: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/gpg_keys',
    describeRoute({
      operationId: 'userListGPGKeys',
      responses: { '200': GPGKeyListResponse, default: ErrorResponse },
      summary: "List the given user's GPG keys",
      tags: ['user'],
    }),
    validator('param', type({ username: 'string' })),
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
    '/users/:username/heatmap',
    describeRoute({
      operationId: 'userGetHeatmapData',
      responses: { '200': UserHeatmapDataResponse, default: ErrorResponse },
      summary: "Get a user's heatmap",
      tags: ['user'],
    }),
    validator('param', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/keys',
    describeRoute({
      operationId: 'userListKeys',
      responses: { '200': PublicKeyListResponse, default: ErrorResponse },
      summary: "List the given user's public keys",
      tags: ['user'],
    }),
    validator('param', type({ username: 'string' })),
    validator(
      'query',
      type({
        'fingerprint?': 'string',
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
    '/users/:username/orgs',
    describeRoute({
      operationId: 'orgListUserOrgs',
      responses: { '200': OrganizationListResponse, default: ErrorResponse },
      summary: "List a user's organizations",
      tags: ['organization'],
    }),
    validator('param', type({ username: 'string' })),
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
    '/users/:username/orgs/:org/permissions',
    describeRoute({
      operationId: 'orgGetUserPermissions',
      responses: { '200': OrganizationPermissionsResponse, default: ErrorResponse },
      summary: 'Get user permissions in organization',
      tags: ['organization'],
    }),
    validator('param', type({ username: 'string', org: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username/projects',
    describeRoute({
      operationId: 'userListProjects',
      responses: { '200': ProjectListResponse, default: ErrorResponse },
      summary: "List a user's projects",
      tags: ['user'],
    }),
    validator('param', type({ username: 'string' })),
    validator(
      'query',
      type({
        'state?': "'open' | 'closed' | 'all'",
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
    '/users/:username/repos',
    describeRoute({
      operationId: 'userListRepos',
      responses: { '200': RepositoryListResponse, default: ErrorResponse },
      summary: 'List the repos owned by the given user',
      tags: ['user'],
    }),
    validator('param', type({ username: 'string' })),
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
    '/users/:username/starred',
    describeRoute({
      operationId: 'userListStarred',
      responses: { '200': RepositoryListResponse, default: ErrorResponse },
      summary: 'The repos that the given user has starred',
      tags: ['user'],
    }),
    validator('param', type({ username: 'string' })),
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
    '/users/:username/subscriptions',
    describeRoute({
      operationId: 'userListSubscriptions',
      responses: { '200': RepositoryListResponse, default: ErrorResponse },
      summary: 'List the repositories watched by a user',
      tags: ['user'],
    }),
    validator('param', type({ username: 'string' })),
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
    '/users/:username/tokens',
    describeRoute({
      operationId: 'userGetTokens',
      responses: { '200': AccessTokenListResponse, default: ErrorResponse },
      summary: "List the authenticated user's access tokens",
      tags: ['user'],
    }),
    validator('param', type({ username: 'string' })),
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
  .post(
    '/users/:username/tokens',
    describeRoute({
      operationId: 'userCreateToken',
      responses: { '201': AccessTokenResponse, default: ErrorResponse },
      summary: 'Create an access token',
      tags: ['user'],
    }),
    validator('param', type({ username: 'string' })),
    validator('json', CreateAccessTokenOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:username/tokens/:token',
    describeRoute({
      operationId: 'userDeleteAccessToken',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'delete an access token',
      tags: ['user'],
    }),
    validator('param', type({ username: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
