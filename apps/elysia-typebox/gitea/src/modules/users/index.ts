import { Elysia, t } from 'elysia'
import {
  APIErrorSchema,
  AccessLevelNameSchema,
  AccessTokenSchema,
  ActivitySchema,
  AttachmentSchema,
  CommentSchema,
  CreateAccessTokenOptionSchema,
  ExternalTrackerSchema,
  ExternalWikiSchema,
  GPGKeySchema,
  GPGKeyEmailSchema,
  InternalTrackerSchema,
  ObjectFormatNameSchema,
  OrganizationSchema,
  OrganizationPermissionsSchema,
  PermissionSchema,
  ProjectSchema,
  PublicKeySchema,
  RepoTransferSchema,
  RepositorySchema,
  StateTypeSchema,
  TeamSchema,
  TeamVisibilitySchema,
  TimeStampSchema,
  UserSchema,
  UserHeatmapDataSchema,
  UserTypeStringSchema,
  VisibilityStringSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    APIError: APIErrorSchema,
    AccessLevelName: AccessLevelNameSchema,
    AccessToken: AccessTokenSchema,
    Activity: ActivitySchema,
    Attachment: AttachmentSchema,
    Comment: CommentSchema,
    CreateAccessTokenOption: CreateAccessTokenOptionSchema,
    ExternalTracker: ExternalTrackerSchema,
    ExternalWiki: ExternalWikiSchema,
    GPGKey: GPGKeySchema,
    GPGKeyEmail: GPGKeyEmailSchema,
    InternalTracker: InternalTrackerSchema,
    ObjectFormatName: ObjectFormatNameSchema,
    Organization: OrganizationSchema,
    OrganizationPermissions: OrganizationPermissionsSchema,
    Permission: PermissionSchema,
    Project: ProjectSchema,
    PublicKey: PublicKeySchema,
    RepoTransfer: RepoTransferSchema,
    Repository: RepositorySchema,
    StateType: StateTypeSchema,
    Team: TeamSchema,
    TeamVisibility: TeamVisibilitySchema,
    TimeStamp: TimeStampSchema,
    User: UserSchema,
    UserHeatmapData: UserHeatmapDataSchema,
    UserTypeString: UserTypeStringSchema,
    VisibilityString: VisibilityStringSchema,
  })
  .get('/users/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.userSearchQuery,
    response: { 200: UsersModel.userSearchResponse200 },
    detail: { tags: ['user'], summary: 'Search for users', operationId: 'userSearch' },
  })
  .get('/users/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userGetParams,
    response: { 200: 'User', default: 'APIError' },
    detail: { tags: ['user'], summary: 'Get a user', operationId: 'userGet' },
  })
  .get('/users/:username/activities/feeds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userListActivityFeedsParams,
    query: UsersModel.userListActivityFeedsQuery,
    response: { 200: UsersModel.userListActivityFeedsResponse200, default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: "List a user's activity feeds",
      operationId: 'userListActivityFeeds',
    },
  })
  .get('/users/:username/followers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userListFollowersParams,
    query: UsersModel.userListFollowersQuery,
    response: { 200: UsersModel.userListFollowersResponse200, default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: "List the given user's followers",
      operationId: 'userListFollowers',
    },
  })
  .get('/users/:username/following', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userListFollowingParams,
    query: UsersModel.userListFollowingQuery,
    response: { 200: UsersModel.userListFollowingResponse200, default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'List the users that the given user is following',
      operationId: 'userListFollowing',
    },
  })
  .get('/users/:username/following/:target', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userCheckFollowingParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Check if one user is following another user',
      operationId: 'userCheckFollowing',
    },
  })
  .get('/users/:username/gpg_keys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userListGPGKeysParams,
    query: UsersModel.userListGPGKeysQuery,
    response: { 200: UsersModel.userListGPGKeysResponse200, default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: "List the given user's GPG keys",
      operationId: 'userListGPGKeys',
    },
  })
  .get('/users/:username/heatmap', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userGetHeatmapDataParams,
    response: { 200: UsersModel.userGetHeatmapDataResponse200, default: 'APIError' },
    detail: { tags: ['user'], summary: "Get a user's heatmap", operationId: 'userGetHeatmapData' },
  })
  .get('/users/:username/keys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userListKeysParams,
    query: UsersModel.userListKeysQuery,
    response: { 200: UsersModel.userListKeysResponse200, default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: "List the given user's public keys",
      operationId: 'userListKeys',
    },
  })
  .get('/users/:username/orgs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.orgListUserOrgsParams,
    query: UsersModel.orgListUserOrgsQuery,
    response: { 200: UsersModel.orgListUserOrgsResponse200, default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: "List a user's organizations",
      operationId: 'orgListUserOrgs',
    },
  })
  .get('/users/:username/orgs/:org/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.orgGetUserPermissionsParams,
    response: { 200: 'OrganizationPermissions', default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Get user permissions in organization',
      operationId: 'orgGetUserPermissions',
    },
  })
  .get('/users/:username/projects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userListProjectsParams,
    query: UsersModel.userListProjectsQuery,
    response: { 200: UsersModel.userListProjectsResponse200, default: 'APIError' },
    detail: { tags: ['user'], summary: "List a user's projects", operationId: 'userListProjects' },
  })
  .get('/users/:username/repos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userListReposParams,
    query: UsersModel.userListReposQuery,
    response: { 200: UsersModel.userListReposResponse200, default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'List the repos owned by the given user',
      operationId: 'userListRepos',
    },
  })
  .get('/users/:username/starred', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userListStarredParams,
    query: UsersModel.userListStarredQuery,
    response: { 200: UsersModel.userListStarredResponse200, default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'The repos that the given user has starred',
      operationId: 'userListStarred',
    },
  })
  .get('/users/:username/subscriptions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userListSubscriptionsParams,
    query: UsersModel.userListSubscriptionsQuery,
    response: { 200: UsersModel.userListSubscriptionsResponse200, default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'List the repositories watched by a user',
      operationId: 'userListSubscriptions',
    },
  })
  .get('/users/:username/tokens', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userGetTokensParams,
    query: UsersModel.userGetTokensQuery,
    response: { 200: UsersModel.userGetTokensResponse200, default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: "List the authenticated user's access tokens",
      operationId: 'userGetTokens',
    },
  })
  .post('/users/:username/tokens', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userCreateTokenParams,
    body: 'CreateAccessTokenOption',
    response: { 201: 'AccessToken', default: 'APIError' },
    detail: { tags: ['user'], summary: 'Create an access token', operationId: 'userCreateToken' },
  })
  .delete('/users/:username/tokens/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.userDeleteAccessTokenParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'delete an access token',
      operationId: 'userDeleteAccessToken',
    },
  })
