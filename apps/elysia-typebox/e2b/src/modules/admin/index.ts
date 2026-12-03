import { Elysia, t } from 'elysia'
import {
  AdminBuildCancelResultSchema,
  AdminSandboxSchema,
  AdminSandboxKillResultSchema,
  AdminSandboxStateSchema,
  AdminTeamRunningSandboxCountsSchema,
  CreatedTeamAPIKeySchema,
  ErrorSchema,
  IdentifierMaskingDetailsSchema,
  NewTeamAPIKeySchema,
  TeamAPIKeySchema,
  TeamUserSchema,
} from '../../components/schemas'
import { AdminModel } from './model'

export const admin = new Elysia()
  .model({
    AdminBuildCancelResult: AdminBuildCancelResultSchema,
    AdminSandbox: AdminSandboxSchema,
    AdminSandboxKillResult: AdminSandboxKillResultSchema,
    AdminSandboxState: AdminSandboxStateSchema,
    AdminTeamRunningSandboxCounts: AdminTeamRunningSandboxCountsSchema,
    CreatedTeamAPIKey: CreatedTeamAPIKeySchema,
    Error: ErrorSchema,
    IdentifierMaskingDetails: IdentifierMaskingDetailsSchema,
    NewTeamAPIKey: NewTeamAPIKeySchema,
    TeamAPIKey: TeamAPIKeySchema,
    TeamUser: TeamUserSchema,
  })
  .post('/admin/teams/:teamID/sandboxes/kill', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminTeamsByTeamIDSandboxesKillParams,
    response: {
      200: 'AdminSandboxKillResult',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Kill all sandboxes for a team',
      description: 'Kills all sandboxes for the specified team',
      operationId: 'postAdminTeamsByTeamIDSandboxesKill',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .get('/admin/sandboxes/running-counts', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AdminTeamRunningSandboxCounts', 401: 'Error', 429: 'Error', 500: 'Error' },
    detail: {
      tags: ['admin'],
      summary: 'Count running sandboxes by team',
      description:
        'Returns a shared snapshot normally refreshed after five seconds. A\nsandbox transitioning out of running can remain counted until removal.\n',
      operationId: 'getAdminSandboxesRunningCounts',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .get('/admin/sandboxes/:sandboxID', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminSandboxesBySandboxIDParams,
    response: {
      200: 'AdminSandbox',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: "Get a sandbox's team and state",
      description:
        'Reads the team and state of a sandbox from its latest lifecycle event.\nThe state lags the sandbox while that event is in flight. A sandbox\nwhose events have expired is not found.\n',
      operationId: 'getAdminSandboxesBySandboxID',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .post('/admin/teams/:teamID/builds/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminTeamsByTeamIDBuildsCancelParams,
    response: {
      200: 'AdminBuildCancelResult',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Cancel all builds for a team',
      description: 'Cancels all in-progress and pending builds for the specified team',
      operationId: 'postAdminTeamsByTeamIDBuildsCancel',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .get('/admin/teams/:teamID/api-keys', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminTeamsByTeamIDApiKeysParams,
    response: {
      200: AdminModel.getAdminTeamsByTeamIDApiKeysResponse200,
      400: 'Error',
      401: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'List team API keys as admin',
      description:
        "Lists a team's API keys for internal service workflows. Unlike `GET /api-keys`, it does not resolve the team, so it also answers for a banned team.",
      operationId: 'getAdminTeamsByTeamIDApiKeys',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .post('/admin/teams/:teamID/api-keys', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.postAdminTeamsByTeamIDApiKeysParams,
    body: 'NewTeamAPIKey',
    response: {
      201: 'CreatedTeamAPIKey',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Create team API key as admin',
      description: 'Creates a team API key for internal service workflows.',
      operationId: 'postAdminTeamsByTeamIDApiKeys',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .delete('/admin/teams/:teamID/api-keys/:apiKeyID', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminTeamsByTeamIDApiKeysByApiKeyIDParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Delete team API key as admin',
      description: 'Deletes a team API key for internal service workflows.',
      operationId: 'deleteAdminTeamsByTeamIDApiKeysByApiKeyID',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
