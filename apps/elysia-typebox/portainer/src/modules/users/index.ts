import { Elysia, t } from 'elysia'
import {
  PortainerAPIKeySchema,
  PortainerHelmUserRepositorySchema,
  PortainerMembershipRoleSchema,
  PortainerTeamMembershipSchema,
  PortainerUserSchema,
  PortainerUserRoleSchema,
  PortainerUserThemeSettingsSchema,
  UsersAccessLocationSchema,
  UsersEffectiveAccessEntrySchema,
  UsersAccessTokenResponseSchema,
  UsersAddHelmRepoUrlPayloadSchema,
  UsersAdminInitPayloadSchema,
  UsersHelmUserRepositoryResponseSchema,
  UsersThemePayloadSchema,
  UsersUserAccessTokenCreatePayloadSchema,
  UsersUserCreatePayloadSchema,
  UsersUserUpdatePasswordPayloadSchema,
  UsersUserUpdatePayloadSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    PortainerAPIKey: PortainerAPIKeySchema,
    PortainerHelmUserRepository: PortainerHelmUserRepositorySchema,
    PortainerMembershipRole: PortainerMembershipRoleSchema,
    PortainerTeamMembership: PortainerTeamMembershipSchema,
    PortainerUser: PortainerUserSchema,
    PortainerUserRole: PortainerUserRoleSchema,
    PortainerUserThemeSettings: PortainerUserThemeSettingsSchema,
    UsersAccessLocation: UsersAccessLocationSchema,
    UsersEffectiveAccessEntry: UsersEffectiveAccessEntrySchema,
    UsersAccessTokenResponse: UsersAccessTokenResponseSchema,
    UsersAddHelmRepoUrlPayload: UsersAddHelmRepoUrlPayloadSchema,
    UsersAdminInitPayload: UsersAdminInitPayloadSchema,
    UsersHelmUserRepositoryResponse: UsersHelmUserRepositoryResponseSchema,
    UsersThemePayload: UsersThemePayloadSchema,
    UsersUserAccessTokenCreatePayload: UsersUserAccessTokenCreatePayloadSchema,
    UsersUserCreatePayload: UsersUserCreatePayloadSchema,
    UsersUserUpdatePasswordPayload: UsersUserUpdatePasswordPayloadSchema,
    UsersUserUpdatePayload: UsersUserUpdatePayloadSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.UserListQuery,
    response: { 200: UsersModel.UserListResponse200, 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'List users',
      description:
        'List Portainer users.\nNon-administrator users will only be able to list other non-administrator user accounts.\nUser passwords are filtered out, and should never be accessible.\n**Access policy**: restricted',
      operationId: 'UserList',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UsersUserCreatePayload',
    response: { 200: 'PortainerUser', 400: t.Void(), 403: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Create a new user',
      description:
        'Create a new Portainer user.\nOnly administrators can create users.\n**Access policy**: restricted',
      operationId: 'UserCreate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UserInspectParams,
    response: { 200: 'PortainerUser', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Inspect a user',
      description:
        'Retrieve details about a user.\nUser passwords are filtered out, and should never be accessible.\n**Access policy**: authenticated',
      operationId: 'UserInspect',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UserUpdateParams,
    body: 'UsersUserUpdatePayload',
    response: {
      200: 'PortainerUser',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['users'],
      summary: 'Update a user',
      description:
        'Update user details. A regular user account can only update his details.\nA regular user account cannot change their username or role.\n**Access policy**: authenticated',
      operationId: 'UserUpdate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .delete('/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UserDeleteParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['users'],
      summary: 'Remove a user',
      description: 'Remove a user.\n**Access policy**: administrator',
      operationId: 'UserDelete',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/users/:id/effective-access', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UserEffectiveAccessInspectParams,
    response: {
      200: UsersModel.UserEffectiveAccessInspectResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['users'],
      summary: "Inspect a user's effective access on every environment",
      description:
        'Returns the resolved role for each environment the user can access,\nfollowing the policy precedence used by the access viewer\n(user-endpoint, user-group, team-endpoint, team-group).\nEnvironments where the user has no role are omitted.\n**Access policy**: restricted',
      operationId: 'UserEffectiveAccessInspect',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/users/:id/helm/repositories', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.HelmUserRepositoriesListParams,
    response: {
      200: 'UsersHelmUserRepositoryResponse',
      400: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['helm'],
      summary: 'List a users helm repositories',
      description: 'Inspect a user helm repositories.\n**Access policy**: authenticated',
      operationId: 'HelmUserRepositoriesList',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/users/:id/helm/repositories', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.HelmUserRepositoryCreateParams,
    body: 'UsersAddHelmRepoUrlPayload',
    response: { 200: 'PortainerHelmUserRepository', 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['helm'],
      summary: 'Create a user helm repository',
      description: 'Create a user helm repository.\n**Access policy**: authenticated',
      operationId: 'HelmUserRepositoryCreate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .delete('/users/:id/helm/repositories/:repositoryID', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.HelmUserRepositoryDeleteParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['helm'],
      summary: 'Delete a users helm repositoryies',
      description: '**Access policy**: authenticated',
      operationId: 'HelmUserRepositoryDelete',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/users/:id/memberships', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UserMembershipsInspectParams,
    response: { 200: 'PortainerTeamMembership', 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Inspect a user memberships',
      description: 'Inspect a user memberships.\n**Access policy**: restricted',
      operationId: 'UserMembershipsInspect',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/users/:id/passwd', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UserUpdatePasswordParams,
    body: 'UsersUserUpdatePasswordPayload',
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Update password for a user',
      description: 'Update password for the specified user.\n**Access policy**: authenticated',
      operationId: 'UserUpdatePassword',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/users/:id/tokens', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UserGetAPIKeysParams,
    response: {
      200: UsersModel.UserGetAPIKeysResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['users'],
      summary: 'Get all API keys for a user',
      description:
        'Gets all API keys for a user.\nOnly the calling user or admin can retrieve api-keys.\n**Access policy**: authenticated',
      operationId: 'UserGetAPIKeys',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/users/:id/tokens', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UserGenerateAPIKeyParams,
    body: 'UsersUserAccessTokenCreatePayload',
    response: {
      200: 'UsersAccessTokenResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['users'],
      summary: 'Generate an API key for a user',
      description:
        'Generates an API key for a user.\nOnly the calling user can generate a token for themselves.\nPassword is required only for internal authentication.\n**Access policy**: restricted',
      operationId: 'UserGenerateAPIKey',
      security: [{ jwt: [] }],
    },
  })
  .delete('/users/:id/tokens/:keyID', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UserRemoveAPIKeyParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Remove an api-key associated to a user',
      description:
        'Remove an api-key associated to a user..\nOnly the calling user or admin can remove api-key.\n**Access policy**: authenticated',
      operationId: 'UserRemoveAPIKey',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/users/admin/check', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Check administrator account existence',
      description:
        'Check if an administrator account exists in the database.\n**Access policy**: public',
      operationId: 'UserAdminCheck',
    },
  })
  .post('/users/admin/init', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsersModel.UserAdminInitHeaders,
    body: 'UsersAdminInitPayload',
    response: { 200: 'PortainerUser', 400: t.Void(), 403: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Initialize administrator account',
      description:
        "Initialize the 'admin' user account.\n**Access policy**: public (requires the X-Setup-Token header on an uninitialized instance unless --no-setup-token is set)",
      operationId: 'UserAdminInit',
    },
  })
  .get('/users/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PortainerUser', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Inspect the current user user',
      description:
        'Retrieve details about the current  user.\nUser passwords are filtered out, and should never be accessible.\n**Access policy**: authenticated',
      operationId: 'CurrentUserInspect',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
