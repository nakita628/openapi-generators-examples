import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(
                z.object({
                  data: z.array(UserSchema).exactOptional(),
                  ok: z.boolean().exactOptional(),
                }),
              ),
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
      z.object({
        q: z.string().exactOptional(),
        uid: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
    '/users/:username',
    describeRoute({
      operationId: 'userGet',
      responses: { '200': UserResponse, default: ErrorResponse },
      summary: 'Get a user',
      tags: ['user'],
    }),
    validator('param', z.object({ username: z.string() })),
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
    validator('param', z.object({ username: z.string() })),
    validator(
      'query',
      z.object({
        'only-performed-by': z.stringbool().exactOptional(),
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
    '/users/:username/followers',
    describeRoute({
      operationId: 'userListFollowers',
      responses: { '200': UserListResponse, default: ErrorResponse },
      summary: "List the given user's followers",
      tags: ['user'],
    }),
    validator('param', z.object({ username: z.string() })),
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
    '/users/:username/following',
    describeRoute({
      operationId: 'userListFollowing',
      responses: { '200': UserListResponse, default: ErrorResponse },
      summary: 'List the users that the given user is following',
      tags: ['user'],
    }),
    validator('param', z.object({ username: z.string() })),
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
    '/users/:username/following/:target',
    describeRoute({
      operationId: 'userCheckFollowing',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Check if one user is following another user',
      tags: ['user'],
    }),
    validator('param', z.object({ username: z.string(), target: z.string() })),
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
    validator('param', z.object({ username: z.string() })),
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
    '/users/:username/heatmap',
    describeRoute({
      operationId: 'userGetHeatmapData',
      responses: { '200': UserHeatmapDataResponse, default: ErrorResponse },
      summary: "Get a user's heatmap",
      tags: ['user'],
    }),
    validator('param', z.object({ username: z.string() })),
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
    validator('param', z.object({ username: z.string() })),
    validator(
      'query',
      z.object({
        fingerprint: z.string().exactOptional(),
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
    '/users/:username/orgs',
    describeRoute({
      operationId: 'orgListUserOrgs',
      responses: { '200': OrganizationListResponse, default: ErrorResponse },
      summary: "List a user's organizations",
      tags: ['organization'],
    }),
    validator('param', z.object({ username: z.string() })),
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
    '/users/:username/orgs/:org/permissions',
    describeRoute({
      operationId: 'orgGetUserPermissions',
      responses: { '200': OrganizationPermissionsResponse, default: ErrorResponse },
      summary: 'Get user permissions in organization',
      tags: ['organization'],
    }),
    validator('param', z.object({ username: z.string(), org: z.string() })),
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
    validator('param', z.object({ username: z.string() })),
    validator(
      'query',
      z.object({
        state: z.enum(['open', 'closed', 'all']).default('open').exactOptional(),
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
    '/users/:username/repos',
    describeRoute({
      operationId: 'userListRepos',
      responses: { '200': RepositoryListResponse, default: ErrorResponse },
      summary: 'List the repos owned by the given user',
      tags: ['user'],
    }),
    validator('param', z.object({ username: z.string() })),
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
    '/users/:username/starred',
    describeRoute({
      operationId: 'userListStarred',
      responses: { '200': RepositoryListResponse, default: ErrorResponse },
      summary: 'The repos that the given user has starred',
      tags: ['user'],
    }),
    validator('param', z.object({ username: z.string() })),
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
    '/users/:username/subscriptions',
    describeRoute({
      operationId: 'userListSubscriptions',
      responses: { '200': RepositoryListResponse, default: ErrorResponse },
      summary: 'List the repositories watched by a user',
      tags: ['user'],
    }),
    validator('param', z.object({ username: z.string() })),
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
    '/users/:username/tokens',
    describeRoute({
      operationId: 'userGetTokens',
      responses: { '200': AccessTokenListResponse, default: ErrorResponse },
      summary: "List the authenticated user's access tokens",
      tags: ['user'],
    }),
    validator('param', z.object({ username: z.string() })),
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
  .post(
    '/users/:username/tokens',
    describeRoute({
      operationId: 'userCreateToken',
      responses: { '201': AccessTokenResponse, default: ErrorResponse },
      summary: 'Create an access token',
      tags: ['user'],
    }),
    validator('param', z.object({ username: z.string() })),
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
    validator('param', z.object({ username: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
